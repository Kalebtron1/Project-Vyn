/**
 * Regression tests for #96: /api/get-available-credit must not turn a failure into
 * "tier 0" credit, and must report the currency the pool actually lends (USDC).
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const simulateTransaction = vi.fn();

vi.mock("@stellar/stellar-sdk", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@stellar/stellar-sdk")>();
  class Server {
    getAccount() {
      return Promise.reject(new Error("not found"));
    }
    simulateTransaction = simulateTransaction;
  }
  return {
    ...actual,
    rpc: { ...actual.rpc, Server, Api: { isSimulationSuccess: (s: { ok?: boolean }) => !!s.ok } },
  };
});

import handler from "../../api/get-available-credit.js";
import { CREDIT_LIMITS, CREDIT_CURRENCY } from "../../api/_credit-limits.mjs";
import { StrKey, nativeToScVal } from "@stellar/stellar-sdk";

const USER = StrKey.encodeEd25519PublicKey(Buffer.alloc(32, 3));
const CONTRACT = StrKey.encodeContract(Buffer.alloc(32, 7));

interface Captured {
  statusCode?: number;
  body?: Record<string, unknown>;
  headers: Record<string, string>;
}

function run() {
  const res: Captured = { headers: {} };
  const r = {
    setHeader: (k: string, v: string) => (res.headers[k] = v),
    status: (c: number) => ((res.statusCode = c), r),
    json: (b: Record<string, unknown>) => ((res.body = b), r),
    end: () => r,
  };
  const req = { method: "POST", headers: {}, body: { userAddress: USER } };
  return handler(req, r).then(() => res);
}

describe("POST /api/get-available-credit", () => {
  beforeEach(() => {
    simulateTransaction.mockReset();
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
    process.env.NFT_CONTRACT_ID = CONTRACT;
  });
  afterEach(() => {
    vi.restoreAllMocks();
    delete process.env.NFT_CONTRACT_ID;
  });

  it("returns 502, not zero credit, when NFT_CONTRACT_ID is missing", async () => {
    delete process.env.NFT_CONTRACT_ID;
    const res = await run();
    expect(res.statusCode).toBe(502);
    expect(res.body?.success).toBeUndefined();
    expect(res.body?.error).toBeTruthy();
  });

  it("returns 502 when the simulation fails", async () => {
    simulateTransaction.mockResolvedValue({ ok: false, error: "rpc down" });
    const res = await run();
    expect(res.statusCode).toBe(502);
    expect(res.body?.availableCredit).toBeUndefined();
  });

  it("returns 502 when the RPC call throws", async () => {
    simulateTransaction.mockRejectedValue(new Error("network"));
    const res = await run();
    expect(res.statusCode).toBe(502);
  });

  it("returns the tier limit in USDC for a normal user", async () => {
    simulateTransaction.mockResolvedValue({
      ok: true,
      result: { retval: nativeToScVal(2, { type: "u32" }) },
    });
    const res = await run();
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({
      success: true,
      tier: 2,
      tierName: "Oro",
      availableCredit: CREDIT_LIMITS[2].amount,
      currency: "USDC",
    });
    expect(CREDIT_CURRENCY).toBe("USDC");
  });
});

describe("credit limits", () => {
  it("match max_principal_for_tier in the lending contract", async () => {
    const { readFileSync } = await import("node:fs");
    const src = readFileSync("backend/contracts/vinculo_lending/src/lib.rs", "utf8");
    const body = src.slice(src.indexOf("fn max_principal_for_tier"));
    for (const tier of [1, 2, 3, 4]) {
      const stroops = new RegExp(`${tier} => ([\\d_]+)`).exec(body)![1].replace(/_/g, "");
      expect(Number(stroops)).toBe(CREDIT_LIMITS[tier as 1 | 2 | 3 | 4].amount * 10_000_000);
    }
  });
});
