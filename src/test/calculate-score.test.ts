/**
 * Regression tests for the scoring algorithm.
 *
 * The score is now computed from the staking_pool's ON-CHAIN aggregates
 * (get_total_deposited / get_total_withdrawn / get_position / get_tx_count),
 * not from Horizon effects. The previous implementation classified a deposit
 * (which DEBITS the user's account) as a "withdrawal", so the score never rose
 * on deposit. These tests pin the new aggregate-based behavior.
 *
 * computeFinancialReputation now takes a single object:
 *   { totalDeposited, totalWithdrawn, position, txCount }
 *
 * How to reproduce manually:
 *   POST /api/calculate-score with { address } — the endpoint reads the same
 *   aggregates on-chain and returns the `score` asserted below.
 */

import { describe, it, expect } from "vitest";
import { computeFinancialReputation } from "../../api/calculate-score.js";
import {
  isScoreAnomalous,
  MAX_SCORE,
  TIER_THRESHOLDS,
  ACTIVITY_SATURATION_TX,
  VOLUME_SATURATION,
} from "../../api/_scoring-core.mjs";

describe("computeFinancialReputation", () => {
  // --- eligibility gate (txCount-based) ---
  it("returns score 0 when tx count is below minimum", () => {
    const result = computeFinancialReputation({
      totalDeposited: 1000,
      totalWithdrawn: 0,
      position: 1000,
      txCount: 2, // < MIN_TX_REQUIRED (3)
    });
    expect(result.score).toBe(0);
    expect(result.tier).toBe(0);
    expect(result.eligibility.isHistoryEligible).toBe(false);
    expect(result.eligibility.remainingForUnlock).toBe(1);
  });

  // --- the core bug: score must RISE as deposits/activity accrue ---
  it("score rises with more activity at full retention", () => {
    const few = computeFinancialReputation({
      totalDeposited: 300, totalWithdrawn: 0, position: 300, txCount: 3,
    });
    const many = computeFinancialReputation({
      totalDeposited: 1000, totalWithdrawn: 0, position: 1000, txCount: 12,
    });
    expect(few.score).toBeGreaterThan(0);
    expect(many.score).toBeGreaterThan(few.score);
  });

  // --- retentionRate cap ---
  it("retentionRate is capped at 1 when position exceeds totalDeposited (yield)", () => {
    const result = computeFinancialReputation({
      totalDeposited: 10_000, totalWithdrawn: 0, position: 15_000, txCount: 5,
    });
    expect(result.metrics.retention).toBeLessThanOrEqual(1);
  });

  it("score with position > deposited equals score with position == deposited", () => {
    const atPar = computeFinancialReputation({
      totalDeposited: 10_000, totalWithdrawn: 0, position: 10_000, txCount: 5,
    });
    const above = computeFinancialReputation({
      totalDeposited: 10_000, totalWithdrawn: 0, position: 20_000, txCount: 5,
    });
    expect(above.score).toBe(atPar.score);
  });

  // --- drain penalty ---
  it("drain penalty: a drained position scores far lower than a healthy one", () => {
    const healthy = computeFinancialReputation({
      totalDeposited: 10_000, totalWithdrawn: 0, position: 10_000, txCount: 6,
    });
    const drained = computeFinancialReputation({
      totalDeposited: 10_000, totalWithdrawn: 9_700, position: 300, txCount: 6,
    }); // position < 10 % of deposited
    expect(drained.score).toBeLessThan(healthy.score);
    expect(drained.score).toBeLessThan(healthy.score * 0.05);
  });

  // --- score ceiling ---
  it("score never exceeds 1000 regardless of inputs", () => {
    const result = computeFinancialReputation({
      totalDeposited: 1_000_000,
      totalWithdrawn: 0,
      position: 1_000_000,
      txCount: 100_000_000_000, // absurd activity → would overflow the cap
    });
    expect(result.score).toBeLessThanOrEqual(1000);
    expect(result.tier).toBeLessThanOrEqual(4);
  });

  // --- tier mapping sanity ---
  it("tier thresholds map correctly (3 txs, 100 deposited, full retention → Plata)", () => {
    // A = 0 (minimum history), V = log10(11)/3 ≈ 0.347 → score ≈ 104 → Plata
    const result = computeFinancialReputation({
      totalDeposited: 100, totalWithdrawn: 0, position: 100, txCount: 3,
    });
    expect(result.tier).toBe(1);
    expect(result.tierName).toBe("Plata");
  });

  // --- recalibration (#95): every tier is reachable with realistic behavior ---
  const full = (deposited: number, txCount: number) =>
    computeFinancialReputation({
      totalDeposited: deposited, totalWithdrawn: 0, position: deposited, txCount,
    });

  const tierFixtures = [
    { name: "Bronce: eligible but tiny (3 tx, 10 USDC)", deposited: 10, txCount: 3, tier: 0, tierName: "Bronce" },
    { name: "Plata: casual saver (3 tx, 100 USDC)", deposited: 100, txCount: 3, tier: 1, tierName: "Plata" },
    { name: "Oro: regular user (10 tx, 500 USDC)", deposited: 500, txCount: 10, tier: 2, tierName: "Oro" },
    { name: "Diamante: active user (30 tx, 2,000 USDC)", deposited: 2_000, txCount: 30, tier: 3, tierName: "Diamante" },
    { name: "Platino: power user (100 tx, 10,000 USDC)", deposited: 10_000, txCount: 100, tier: 4, tierName: "Platino" },
  ];

  it.each(tierFixtures)("$name", ({ deposited, txCount, tier, tierName }) => {
    const result = full(deposited, txCount);
    expect(result.tier).toBe(tier);
    expect(result.tierName).toBe(tierName);
  });

  it("Platino is exactly MAX_SCORE at saturation and not before", () => {
    expect(full(VOLUME_SATURATION, ACTIVITY_SATURATION_TX).score).toBe(MAX_SCORE);
    expect(full(VOLUME_SATURATION, ACTIVITY_SATURATION_TX - 1).tier).toBe(3);
    expect(full(VOLUME_SATURATION - 1, ACTIVITY_SATURATION_TX).tier).toBe(3);
  });

  it("each tier boundary is crossed at its documented threshold", () => {
    for (const [min, tier] of TIER_THRESHOLDS as [number, number][]) {
      // Sweep deposits at 100 tx: score is monotonic in volume, so the first deposit
      // that reaches `min` must land exactly in `tier`.
      let d = 1;
      while (full(d, ACTIVITY_SATURATION_TX).score < min) d += 1;
      expect(full(d, ACTIVITY_SATURATION_TX).tier).toBe(tier);
      expect(full(d - 1, ACTIVITY_SATURATION_TX).tier).toBe(tier - 1);
    }
  });

  it("score is monotonic in volume and in activity", () => {
    let prev = -1;
    for (const d of [10, 50, 200, 1_000, 5_000, 10_000, 100_000]) {
      const s = full(d, 30).score;
      expect(s).toBeGreaterThanOrEqual(prev);
      prev = s;
    }
    prev = -1;
    for (const n of [3, 5, 10, 30, 60, 100, 10_000]) {
      const s = full(1_000, n).score;
      expect(s).toBeGreaterThanOrEqual(prev);
      prev = s;
    }
  });

  it("volume is bounded: a huge deposit with minimal history stays at Oro", () => {
    const whale = full(50_000_000, 3);
    expect(whale.tier).toBe(2);
    expect(whale.score).toBeLessThan(500);
  });

  it("activity cannot replace capital: 1,000 micro-ops on 200 USDC stay below Diamante", () => {
    const farmer = full(200, 1_000);
    expect(farmer.tier).toBeLessThanOrEqual(2);
    expect(farmer.score).toBeLessThan(full(2_000, 30).score);
  });

  it("partial withdrawal lowers the score proportionally to retention", () => {
    const held = full(2_000, 30);
    const half = computeFinancialReputation({
      totalDeposited: 2_000, totalWithdrawn: 1_000, position: 1_000, txCount: 30,
    });
    expect(half.score).toBeCloseTo(held.score * 0.5, 1);
    expect(half.tier).toBeLessThan(held.tier);
  });

  it("draining a Platino position drops it out of Platino to Bronce", () => {
    const healthy = full(10_000, 100);
    const drained = computeFinancialReputation({
      totalDeposited: 10_000, totalWithdrawn: 9_500, position: 500, txCount: 100,
    });
    expect(healthy.tier).toBe(4);
    expect(drained.tier).toBe(0);
    expect(drained.score).toBeLessThan(healthy.score * 0.05);
  });

  it("zero deposits never score, whatever the tx count", () => {
    const r = computeFinancialReputation({
      totalDeposited: 0, totalWithdrawn: 0, position: 0, txCount: 500,
    });
    expect(r.score).toBe(0);
    expect(r.tier).toBe(0);
  });

  it("ignores NaN / negative inputs instead of producing NaN scores", () => {
    const r = computeFinancialReputation({
      totalDeposited: NaN, totalWithdrawn: -5, position: -1, txCount: 10,
    } as never);
    expect(Number.isFinite(r.score)).toBe(true);
    expect(r.score).toBe(0);
  });

  // --- anomaly thresholds follow the new range ---
  it("the maximum legitimate score is not flagged as anomalous", () => {
    const max = full(VOLUME_SATURATION * 1_000, 100_000_000_000);
    expect(max.score).toBe(MAX_SCORE);
    expect(isScoreAnomalous(max)).toBe(false);
  });

  it("flags scores above MAX_SCORE or retention above 1", () => {
    expect(isScoreAnomalous({ score: MAX_SCORE + 0.01, metrics: { retention: 1 } })).toBe(true);
    expect(isScoreAnomalous({ score: 500, metrics: { retention: 1.01 } })).toBe(true);
    expect(isScoreAnomalous({ score: 500, metrics: { retention: 1 } })).toBe(false);
  });
});
