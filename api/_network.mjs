// Configuración de red Stellar para el API (#97). ÚNICO lugar con URLs y passphrase de red.
// Cambiar de testnet a mainnet es cuestión de variables de entorno:
//   STELLAR_NETWORK      "testnet" (default) | "mainnet" (alias: "public")
//   SOROBAN_RPC_URL      opcional; en mainnet es obligatoria (no hay RPC público de la SDF)
//   HORIZON_URL          opcional
//   FRIENDBOT_URL        opcional (solo testnet)
// El frontend tiene su espejo en src/stellar/network.ts.

const PRESETS = {
  testnet: {
    network: "testnet",
    passphrase: "Test SDF Network ; September 2015",
    rpcUrl: "https://soroban-testnet.stellar.org",
    horizonUrl: "https://horizon-testnet.stellar.org",
    friendbotUrl: "https://friendbot.stellar.org",
  },
  mainnet: {
    network: "mainnet",
    passphrase: "Public Global Stellar Network ; September 2015",
    rpcUrl: null,
    horizonUrl: "https://horizon.stellar.org",
    friendbotUrl: null,
  },
};

const ALIASES = { testnet: "testnet", mainnet: "mainnet", public: "mainnet" };

const clean = (v) => (typeof v === "string" && v.trim() ? v.trim().replace(/\/+$/, "") : undefined);

/** Resuelve la configuración a partir de un objeto de entorno. Lanza si la red es desconocida. */
export function resolveNetworkConfig(env = process.env) {
  const raw = clean(env.STELLAR_NETWORK) ?? "testnet";
  const key = ALIASES[raw.toLowerCase()];
  if (!key) {
    throw new Error(`STELLAR_NETWORK desconocida: "${raw}". Valores válidos: testnet, mainnet.`);
  }
  const preset = PRESETS[key];
  const rpcUrl = clean(env.SOROBAN_RPC_URL) ?? preset.rpcUrl;
  if (!rpcUrl) {
    throw new Error(`Falta SOROBAN_RPC_URL: no hay RPC por defecto para ${key}.`);
  }
  return {
    network: preset.network,
    isTestnet: key === "testnet",
    passphrase: preset.passphrase,
    rpcUrl,
    horizonUrl: clean(env.HORIZON_URL) ?? preset.horizonUrl,
    friendbotUrl: clean(env.FRIENDBOT_URL) ?? preset.friendbotUrl,
  };
}

const config = resolveNetworkConfig();

export const STELLAR_NETWORK = config.network;
export const IS_TESTNET = config.isTestnet;
export const NETWORK_PASSPHRASE = config.passphrase;
export const SOROBAN_RPC_URL = config.rpcUrl;
export const HORIZON_URL = config.horizonUrl;
export const FRIENDBOT_URL = config.friendbotUrl;
