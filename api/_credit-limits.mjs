// Credit limits per SBT tier, in whole units of the lending pool's token.
//
// MUST match `max_principal_for_tier` in backend/contracts/vinculo_lending/src/lib.rs
// (that function uses 7-decimal stroops: 300_000_0000 = 300). If one changes, change the
// other and redeploy the contract.
export const CREDIT_CURRENCY = "USDC";

export const CREDIT_LIMITS = {
  0: { name: "Bronce", amount: 0 },
  1: { name: "Plata", amount: 300 },
  2: { name: "Oro", amount: 600 },
  3: { name: "Diamante", amount: 1500 },
  4: { name: "Platino", amount: 5000 },
};

export function creditForTier(tier) {
  return CREDIT_LIMITS[tier] || CREDIT_LIMITS[0];
}
