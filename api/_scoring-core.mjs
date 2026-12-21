// Núcleo de scoring de reputación — ÚNICA fuente de verdad, compartida por:
//   - api/calculate-score.js          (Vercel serverless, ESM)
//   - backend/server.js               (Express local dev, CommonJS → `await import()`)
//
// El score se calcula con los contadores REALES que el staking_pool mantiene
// on-chain (get_total_deposited / get_total_withdrawn / get_position / get_tx_count),
// NO con effects de Horizon. El enfoque por Horizon clasificaba mal los depósitos
// (al depositar la cuenta del usuario se DEBITA, y eso se contaba como "retiro") y
// además contaba interacciones con CUALQUIER contrato de la cuenta, por lo que un
// contrato recién desplegado seguía mostrando historial viejo. Mantener esta lógica
// en un solo módulo evita que local y producción vuelvan a divergir.

import {
  rpc,
  TransactionBuilder,
  Networks,
  Operation,
  BASE_FEE,
  nativeToScVal,
  scValToNative,
} from "@stellar/stellar-sdk";

const DEFAULT_RPC_URL = "https://soroban-testnet.stellar.org";
export const MIN_TX_REQUIRED = 3;

// Curva de scoring (recalibrada, issue #95). Todos los componentes se CLAMPEAN, así que
// cada cota se alcanza exactamente y el score nunca pasa de MAX_SCORE.
export const MAX_SCORE = 1000;
// Actividad: escala log10 desde el mínimo elegible (A = 0) hasta ACTIVITY_SATURATION_TX (A = 1).
export const ACTIVITY_SATURATION_TX = 100;
// Volumen: escala log10 de totalDeposited / VOLUME_UNIT; V = 1 desde VOLUME_SATURATION (USDC).
export const VOLUME_UNIT = 10;
export const VOLUME_SATURATION = 10_000;
// El volumen escala TODO el score (multiplicador) y la actividad lo modula entre
// ACTIVITY_FLOOR (mínimo elegible) y 1 (saturada). Así miles de micro-operaciones con
// poco capital no suben de tier, y un depósito enorme con 3 tx no pasa de Oro.
export const ACTIVITY_FLOOR = 0.3;
// Umbrales de tier: [score mínimo, tier, nombre], de mayor a menor.
export const TIER_THRESHOLDS = [
  [1000, 4, "Platino"],
  [500, 3, "Diamante"],
  [150, 2, "Oro"],
  [50, 1, "Plata"],
];

/**
 * Reputación financiera a partir de los agregados on-chain del staking_pool.
 *
 * Entradas (todas leídas del contrato, no de Horizon):
 *   totalDeposited — ingreso acumulado del usuario (get_total_deposited).
 *   totalWithdrawn — retiro acumulado del usuario (get_total_withdrawn).
 *   position       — valor redimible en vivo (get_position) = principal + rendimiento real.
 *   txCount        — nº de operaciones (get_tx_count) → factor de actividad.
 *
 *  retentionRate  — min(position / totalDeposited, 1). Capado a 1 para que el
 *                   rendimiento no infle el score por encima de retención plena.
 *                   El contrato no guarda fechas, así que "tiempo retenido" no es
 *                   derivable; la retención mide cuánto del ingreso sigue dentro.
 *  activityFactor — A = clamp((log10(txCount + 1) - log10(MIN_TX_REQUIRED + 1)) /
 *                   (log10(ACTIVITY_SATURATION_TX + 1) - log10(MIN_TX_REQUIRED + 1)), 0, 1).
 *                   0 con el mínimo de 3 tx, 1 desde 100 tx.
 *  volumeFactor   — V = clamp(log10(1 + totalDeposited / VOLUME_UNIT) / log10(1 + VOLUME_SATURATION / VOLUME_UNIT), 0, 1).
 *                   1 desde 10 000 USDC depositados.
 *
 *  Fórmula final  — MAX_SCORE * retentionRate * V * (ACTIVITY_FLOOR + (1 - ACTIVITY_FLOOR) * A).
 *  Penalización por drenaje — si position < 10 % de totalDeposited, score *= 0.2.
 *
 * Umbrales de tier (sin cambios):
 *   >= 1000 → Platino (4) · >= 500 → Diamante (3) · >= 150 → Oro (2)
 *   >= 50   → Plata (1)   · < 50  → Bronce (0)
 * Alcanzables con retención plena: Plata ≈ 3 tx y 22 USDC · Oro ≈ 10 tx y 65 USDC ·
 * Diamante ≈ 30 tx y 1 050 USDC · Platino = 100 tx y 10 000 USDC.
 */
export function computeFinancialReputation({ totalDeposited, totalWithdrawn, position, txCount }) {
  const deposited = Math.max(0, Number(totalDeposited) || 0);
  const withdrawn = Math.max(0, Number(totalWithdrawn) || 0);
  const balance = Math.max(0, Number(position) || 0);
  const count = Math.max(0, Math.floor(Number(txCount) || 0));

  if (count < MIN_TX_REQUIRED) {
    return {
      score: 0,
      tier: 0,
      tierName: "Bronce",
      eligibility: {
        minHistoryRequired: MIN_TX_REQUIRED,
        historyCount: count,
        isHistoryEligible: false,
        remainingForUnlock: MIN_TX_REQUIRED - count,
      },
    };
  }

  const clamp01 = (x) => Math.min(Math.max(x, 0), 1);

  // Retención: posición viva vs. ingreso acumulado, capada a 1.
  const retentionRate = deposited > 0 ? Math.min(balance / deposited, 1) : 0;

  // Actividad logarítmica, normalizada entre el mínimo elegible y la saturación.
  const logMin = Math.log10(MIN_TX_REQUIRED + 1);
  const activityFactor = clamp01(
    (Math.log10(count + 1) - logMin) / (Math.log10(ACTIVITY_SATURATION_TX + 1) - logMin)
  );

  // Volumen logarítmico acotado: un depósito enorme no escala sin límite.
  const volumeFactor = clamp01(
    Math.log10(1 + deposited / VOLUME_UNIT) / Math.log10(1 + VOLUME_SATURATION / VOLUME_UNIT)
  );

  let score =
    MAX_SCORE * retentionRate * volumeFactor * (ACTIVITY_FLOOR + (1 - ACTIVITY_FLOOR) * activityFactor);

  // Penalización por drenaje: balance por debajo del 10 % de lo depositado → -80 %.
  if (deposited > 0 && balance < deposited * 0.1) {
    score *= 0.2;
  }

  // Tope duro en MAX_SCORE (los clamps ya lo garantizan; defensa ante cambios futuros).
  score = Math.min(score, MAX_SCORE);

  let tier = 0;
  let tierName = "Bronce";
  for (const [min, t, name] of TIER_THRESHOLDS) {
    if (score >= min) { tier = t; tierName = name; break; }
  }

  return {
    score: parseFloat(score.toFixed(2)),
    tier,
    tierName,
    eligibility: {
      minHistoryRequired: MIN_TX_REQUIRED,
      historyCount: count,
      isHistoryEligible: true,
      remainingForUnlock: 0,
    },
    metrics: {
      retention: parseFloat(retentionRate.toFixed(2)),
      activity: parseFloat(activityFactor.toFixed(2)),
      volume: parseFloat(volumeFactor.toFixed(2)),
      volumeIn: deposited,
      volumeOut: withdrawn,
    },
  };
}

// Alineados con el rango recalibrado: score <= MAX_SCORE y retención <= 1 son invariantes
// de computeFinancialReputation, así que superarlos solo ocurre si se rompe un clamp
// (bug) o el resultado se manipula. Un score anómalo bloquea el mint.
const SCORE_ANOMALY_THRESHOLD = MAX_SCORE;
const RETENTION_ANOMALY_THRESHOLD = 1;

export function isScoreAnomalous(result) {
  return result.score > SCORE_ANOMALY_THRESHOLD || (result.metrics?.retention ?? 0) > RETENTION_ANOMALY_THRESHOLD;
}

// Lee los contadores del staking_pool por simulación de Soroban (mismo patrón que
// calculate-score). Devuelve los agregados ya convertidos a unidades del token.
// `contractId` es OBLIGATORIO: sin él no hay forma de saber qué contrato leer, y leer
// uno equivocado (o ninguno) es justo lo que mostraba historial de un contrato viejo.
export async function getOnChainAggregates(userAddress, { contractId, rpcUrl = DEFAULT_RPC_URL } = {}) {
  if (!contractId) {
    throw new Error("STAKING_CONTRACT_ID no configurado");
  }
  const server = new rpc.Server(rpcUrl);

  let account;
  try {
    account = await server.getAccount(userAddress);
  } catch (e) {
    // Cuenta no fondeada en testnet → sin posición ni historial.
    return { totalDeposited: 0, totalWithdrawn: 0, position: 0, txCount: 0 };
  }

  const readContract = async (fnName) => {
    const tx = new TransactionBuilder(account, {
      fee: BASE_FEE,
      networkPassphrase: Networks.TESTNET,
    })
      .addOperation(
        Operation.invokeContractFunction({
          contract: contractId,
          function: fnName,
          args: [nativeToScVal(userAddress, { type: "address" })],
        })
      )
      .setTimeout(30)
      .build();

    const response = await server.simulateTransaction(tx);
    if (rpc.Api.isSimulationSuccess(response) && response.result) {
      return scValToNative(response.result.retval);
    }
    return 0;
  };

  const [depositedRaw, withdrawnRaw, positionRaw, txCountRaw] = await Promise.all([
    readContract("get_total_deposited"),
    readContract("get_total_withdrawn"),
    readContract("get_position"),
    readContract("get_tx_count"),
  ]);

  return {
    totalDeposited: Number(depositedRaw) / 10000000,
    totalWithdrawn: Number(withdrawnRaw) / 10000000,
    position: Number(positionRaw) / 10000000,
    txCount: Number(txCountRaw) || 0,
  };
}
