import { describe, expect, it } from "vitest";
import { resolveNetworkConfig as resolveFront } from "@/stellar/network";
import { resolveNetworkConfig as resolveApi } from "../../api/_network.mjs";

describe("network config (#97)", () => {
  it("defaults to testnet", () => {
    const f = resolveFront({});
    expect(f.network).toBe("testnet");
    expect(f.passphrase).toBe("Test SDF Network ; September 2015");
    expect(f.rpcUrl).toBe("https://soroban-testnet.stellar.org");
    expect(f.horizonUrl).toBe("https://horizon-testnet.stellar.org");
    expect(f.friendbotUrl).toBe("https://friendbot.stellar.org");
    const a = resolveApi({});
    expect(a.passphrase).toBe(f.passphrase);
    expect(a.rpcUrl).toBe(f.rpcUrl);
    expect(a.horizonUrl).toBe(f.horizonUrl);
  });

  it("switches to mainnet with an RPC url and drops friendbot", () => {
    const f = resolveFront({ VITE_STELLAR_NETWORK: "mainnet", VITE_SOROBAN_RPC_URL: "https://rpc.example/" });
    expect(f.passphrase).toBe("Public Global Stellar Network ; September 2015");
    expect(f.rpcUrl).toBe("https://rpc.example");
    expect(f.friendbotUrl).toBeNull();
    expect(f.explorerNetwork).toBe("public");
    const a = resolveApi({ STELLAR_NETWORK: "public", SOROBAN_RPC_URL: "https://rpc.example" });
    expect(a.network).toBe("mainnet");
    expect(a.horizonUrl).toBe("https://horizon.stellar.org");
  });

  it("lets env vars override URLs", () => {
    expect(resolveFront({ VITE_HORIZON_URL: "https://h.example" }).horizonUrl).toBe("https://h.example");
    expect(resolveApi({ SOROBAN_RPC_URL: "https://r.example" }).rpcUrl).toBe("https://r.example");
  });

  it("fails clearly on unknown networks and on mainnet without RPC", () => {
    expect(() => resolveFront({ VITE_STELLAR_NETWORK: "devnet" })).toThrow(/desconocida/);
    expect(() => resolveApi({ STELLAR_NETWORK: "devnet" })).toThrow(/desconocida/);
    expect(() => resolveFront({ VITE_STELLAR_NETWORK: "mainnet" })).toThrow(/VITE_SOROBAN_RPC_URL/);
    expect(() => resolveApi({ STELLAR_NETWORK: "mainnet" })).toThrow(/SOROBAN_RPC_URL/);
  });
});
