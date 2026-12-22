// Configuración de red Stellar del frontend (#97). ÚNICO lugar con URLs y passphrase de red.
// Cambiar de testnet a mainnet es cuestión de variables de entorno:
//   VITE_STELLAR_NETWORK   "testnet" (default) | "mainnet" (alias: "public")
//   VITE_SOROBAN_RPC_URL   opcional; en mainnet es obligatoria (no hay RPC público de la SDF)
//   VITE_HORIZON_URL       opcional
//   VITE_FRIENDBOT_URL     opcional (solo testnet)
// No importa el SDK a propósito: el SDK se carga de forma diferida en varias pantallas.
// El API tiene su espejo en api/_network.mjs.

export type StellarNetwork = "testnet" | "mainnet";

export interface NetworkConfig {
  network: StellarNetwork;
  isTestnet: boolean;
  passphrase: string;
  rpcUrl: string;
  horizonUrl: string;
  /** null en mainnet: ahí no existe Friendbot. */
  friendbotUrl: string | null;
  /** Segmento de la URL de stellar.expert. */
  explorerNetwork: "testnet" | "public";
}

const PRESETS = {
  testnet: {
    passphrase: "Test SDF Network ; September 2015",
    rpcUrl: "https://soroban-testnet.stellar.org" as string | null,
    horizonUrl: "https://horizon-testnet.stellar.org",
    friendbotUrl: "https://friendbot.stellar.org" as string | null,
    explorerNetwork: "testnet" as const,
  },
  mainnet: {
    passphrase: "Public Global Stellar Network ; September 2015",
    rpcUrl: null as string | null,
    horizonUrl: "https://horizon.stellar.org",
    friendbotUrl: null as string | null,
    explorerNetwork: "public" as const,
  },
};

const ALIASES: Record<string, StellarNetwork> = { testnet: "testnet", mainnet: "mainnet", public: "mainnet" };

const clean = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim() ? v.trim().replace(/\/+$/, "") : undefined;

/** Resuelve la configuración a partir de un objeto de entorno. Lanza si la red es desconocida. */
export function resolveNetworkConfig(env: Record<string, unknown>): NetworkConfig {
  const raw = clean(env.VITE_STELLAR_NETWORK) ?? "testnet";
  const network = ALIASES[raw.toLowerCase()];
  if (!network) {
    throw new Error(`VITE_STELLAR_NETWORK desconocida: "${raw}". Valores válidos: testnet, mainnet.`);
  }
  const preset = PRESETS[network];
  const rpcUrl = clean(env.VITE_SOROBAN_RPC_URL) ?? preset.rpcUrl;
  if (!rpcUrl) {
    throw new Error(`Falta VITE_SOROBAN_RPC_URL: no hay RPC por defecto para ${network}.`);
  }
  return {
    network,
    isTestnet: network === "testnet",
    passphrase: preset.passphrase,
    rpcUrl,
    horizonUrl: clean(env.VITE_HORIZON_URL) ?? preset.horizonUrl,
    friendbotUrl: clean(env.VITE_FRIENDBOT_URL) ?? preset.friendbotUrl,
    explorerNetwork: preset.explorerNetwork,
  };
}

const config = resolveNetworkConfig(import.meta.env);

export const STELLAR_NETWORK = config.network;
export const IS_TESTNET = config.isTestnet;
export const NETWORK_PASSPHRASE = config.passphrase;
export const RPC_URL = config.rpcUrl;
export const HORIZON_URL = config.horizonUrl;
export const FRIENDBOT_URL = config.friendbotUrl;

const EXPLORER_BASE = `https://stellar.expert/explorer/${config.explorerNetwork}`;
export const explorerUrl = (): string => `${EXPLORER_BASE}/`;
export const explorerTxUrl = (hash: string): string => `${EXPLORER_BASE}/tx/${hash}`;
export const explorerAccountUrl = (address: string): string => `${EXPLORER_BASE}/account/${address}`;
