#![cfg(test)]
extern crate std;

use crate::{Loan, VinculoLending, VinculoLendingClient};
use soroban_sdk::{
    testutils::{Address as _, MockAuth, MockAuthInvoke},
    token, Address, Env, IntoVal,
};
use vinculo_sbt::{VinculoSBT, VinculoSBTClient};

struct Setup {
    env: Env,
    lending_addr: Address,
    lending: VinculoLendingClient<'static>,
    sbt_addr: Address,
    sbt: VinculoSBTClient<'static>,
    admin: Address,
    treasury: Address,
    token_addr: Address,
    token: token::Client<'static>,
    token_admin: token::StellarAssetClient<'static>,
}

fn setup() -> Setup {
    let env = Env::default();
    env.mock_all_auths_allowing_non_root_auth();

    // USDC simulado (Stellar Asset Contract).
    let issuer = Address::generate(&env);
    let sac = env.register_stellar_asset_contract_v2(issuer);
    let token_addr = sac.address();
    let token = token::Client::new(&env, &token_addr);
    let token_admin = token::StellarAssetClient::new(&env, &token_addr);

    // Contrato real de SBT.
    let admin = Address::generate(&env);
    let sbt_addr = env.register_contract(None, VinculoSBT);
    let sbt = VinculoSBTClient::new(&env, &sbt_addr);
    sbt.init(&admin);

    // Contrato de préstamos inicializado con token, SBT y tesorería.
    let treasury = Address::generate(&env);
    let lending_addr = env.register_contract(None, VinculoLending);
    let lending = VinculoLendingClient::new(&env, &lending_addr);
    lending.init_lending(&token_addr, &sbt_addr, &treasury);

    Setup {
        env,
        lending_addr,
        lending,
        sbt_addr,
        sbt,
        admin,
        treasury,
        token_addr,
        token,
        token_admin,
    }
}

/// Fondea el pool con `amount` desde un usuario nuevo y devuelve ese usuario.
fn fund(s: &Setup, amount: i128) -> Address {
    let funder = Address::generate(&s.env);
    s.token_admin.mint(&funder, &amount);
    s.lending.fund_pool(&funder, &amount);
    funder
}

/// Crea un usuario con tier `tier` y devuelve su dirección.
fn user_with_tier(s: &Setup, tier: u32) -> Address {
    let user = Address::generate(&s.env);
    s.sbt.mint(&s.admin, &user, &tier);
    user
}

// ─── init_lending ─────────────────────────────────────────────────────────────

#[test]
fn test_init_stores_treasury() {
    let s = setup();
    assert_eq!(s.lending.get_treasury(), s.treasury);
}

#[test]
fn test_init_rejects_reinit() {
    let s = setup();
    let res = s.lending.try_init_lending(
        &s.token_addr,
        &s.sbt_addr,
        &Address::generate(&s.env),
    );
    assert!(res.is_err());
}

// ─── fund_pool ────────────────────────────────────────────────────────────────

#[test]
fn test_fund_pool_moves_tokens_into_contract() {
    let s = setup();
    let funder = Address::generate(&s.env);
    s.token_admin.mint(&funder, &1_000);

    s.lending.fund_pool(&funder, &1_000);

    assert_eq!(s.token.balance(&funder), 0);
    assert_eq!(s.lending.get_pool_balance(), 1_000);
}

#[test]
fn test_fund_pool_rejects_zero_amount() {
    let s = setup();
    let funder = Address::generate(&s.env);
    s.token_admin.mint(&funder, &1_000);
    let res = s.lending.try_fund_pool(&funder, &0);
    assert!(res.is_err());
}

#[test]
fn test_fund_pool_fails_before_init() {
    let env = Env::default();
    env.mock_all_auths();
    let lending_addr = env.register_contract(None, VinculoLending);
    let lending = VinculoLendingClient::new(&env, &lending_addr);
    let funder = Address::generate(&env);
    let res = lending.try_fund_pool(&funder, &100);
    assert!(res.is_err());
}

// ─── request_loan ─────────────────────────────────────────────────────────────

#[test]
fn test_request_loan_transfers_funds_and_records_loan() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);

    s.lending.request_loan(&user, &1_000, &1);

    // El principal llega al usuario y sale del pool.
    assert_eq!(s.token.balance(&user), 1_000);
    assert_eq!(s.lending.get_pool_balance(), 9_000);

    let loan = s.lending.get_loan(&user);
    assert_eq!(
        loan,
        Loan {
            principal: 1_000,
            total_owed: 1_050, // principal + 5%
            due_timestamp: s.env.ledger().timestamp() + 60,
            months: 1,
            apy_bps: 500,
        }
    );
}

#[test]
fn test_request_loan_fails_without_tier() {
    let s = setup();
    fund(&s, 10_000);
    let user = Address::generate(&s.env);
    let res = s.lending.try_request_loan(&user, &1_000, &1);
    assert!(res.is_err());
}

#[test]
fn test_request_loan_fails_over_tier_limit() {
    let s = setup();
    fund(&s, 1_000_000_0000);
    let user = user_with_tier(&s, 1); // tope 300_000_0000
    let res = s.lending.try_request_loan(&user, &300_000_0001, &1);
    assert!(res.is_err());
}

#[test]
fn test_request_loan_fails_with_active_loan() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    s.lending.request_loan(&user, &1_000, &1);

    let res = s.lending.try_request_loan(&user, &500, &1);
    assert!(res.is_err());
}

#[test]
fn test_request_loan_fails_with_insufficient_liquidity() {
    let s = setup();
    fund(&s, 500);
    let user = user_with_tier(&s, 1);
    let res = s.lending.try_request_loan(&user, &1_000, &1);
    assert!(res.is_err());
}

#[test]
fn test_request_loan_rejects_invalid_term() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    let res = s.lending.try_request_loan(&user, &1_000, &2);
    assert!(res.is_err());
}

#[test]
fn test_request_loan_rejects_zero_amount() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    let res = s.lending.try_request_loan(&user, &0, &1);
    assert!(res.is_err());
}

// ─── repay ────────────────────────────────────────────────────────────────────

#[test]
fn test_partial_repay_reduces_total_owed_without_accruing_interest() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    s.lending.request_loan(&user, &1_000, &1);
    s.token_admin.mint(&user, &500);

    s.lending.repay(&user, &500);

    let loan = s.lending.get_loan(&user);
    assert_eq!(loan.principal, 1_000);
    assert_eq!(loan.total_owed, 550);
    assert_eq!(s.lending.get_accrued_interest(), 0);
    assert_eq!(s.token.balance(&user), 1_000);
    assert_eq!(s.lending.get_pool_balance(), 9_500);
}

#[test]
fn test_full_repay_clears_loan_and_accrues_interest() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    s.lending.request_loan(&user, &1_000, &1);
    s.token_admin.mint(&user, &1_050);

    s.lending.repay(&user, &1_050);

    assert_eq!(s.lending.get_loan(&user), Loan::default());
    assert_eq!(s.lending.get_accrued_interest(), 50);
    assert_eq!(s.lending.get_pool_balance(), 10_050);
    assert_eq!(s.token.balance(&user), 1_000);
}

#[test]
fn test_repay_caps_at_total_owed() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    s.lending.request_loan(&user, &1_000, &1);
    s.token_admin.mint(&user, &2_000);

    s.lending.repay(&user, &2_000);

    // Solo se cobra el total adeudado; el resto queda en la wallet.
    assert_eq!(s.token.balance(&user), 1_950);
    assert_eq!(s.lending.get_loan(&user), Loan::default());
    assert_eq!(s.lending.get_accrued_interest(), 50);
}

#[test]
fn test_repay_fails_without_loan() {
    let s = setup();
    let user = Address::generate(&s.env);
    s.token_admin.mint(&user, &1_000);
    let res = s.lending.try_repay(&user, &100);
    assert!(res.is_err());
}

#[test]
fn test_repay_rejects_zero_amount() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    s.lending.request_loan(&user, &1_000, &1);
    let res = s.lending.try_repay(&user, &0);
    assert!(res.is_err());
}

// ─── withdraw_interest ────────────────────────────────────────────────────────

#[test]
fn test_withdraw_interest_transfers_to_treasury() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    s.lending.request_loan(&user, &1_000, &1);
    s.token_admin.mint(&user, &1_050);
    s.lending.repay(&user, &1_050);

    let withdrawn = s.lending.withdraw_interest(&30);

    assert_eq!(withdrawn, 30);
    assert_eq!(s.token.balance(&s.treasury), 30);
    assert_eq!(s.lending.get_accrued_interest(), 20);
    assert_eq!(s.lending.get_pool_balance(), 10_020);
}

#[test]
fn test_withdraw_interest_caps_at_accrued_amount() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    s.lending.request_loan(&user, &1_000, &1);
    s.token_admin.mint(&user, &1_050);
    s.lending.repay(&user, &1_050);

    let withdrawn = s.lending.withdraw_interest(&1_000_000);

    assert_eq!(withdrawn, 50);
    assert_eq!(s.lending.get_accrued_interest(), 0);
    assert_eq!(s.token.balance(&s.treasury), 50);
}

#[test]
fn test_withdraw_interest_fails_when_nothing_accrued() {
    let s = setup();
    fund(&s, 1_000);
    let res = s.lending.try_withdraw_interest(&10);
    assert!(res.is_err());
}

#[test]
fn test_withdraw_interest_rejects_non_treasury_caller() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    s.lending.request_loan(&user, &1_000, &1);
    s.token_admin.mint(&user, &1_050);
    s.lending.repay(&user, &1_050);

    let attacker = Address::generate(&s.env);
    s.env.mock_auths(&[MockAuth {
        address: &attacker,
        invoke: &MockAuthInvoke {
            contract: &s.lending_addr,
            fn_name: "withdraw_interest",
            args: (10i128,).into_val(&s.env),
            sub_invokes: &[],
        },
    }]);
    let res = s.lending.try_withdraw_interest(&10);
    assert!(res.is_err());
}

// ─── withdraw_pool ────────────────────────────────────────────────────────────

#[test]
fn test_withdraw_pool_transfers_liquidity_to_treasury() {
    let s = setup();
    fund(&s, 1_000);

    let withdrawn = s.lending.withdraw_pool(&400);

    assert_eq!(withdrawn, 400);
    assert_eq!(s.token.balance(&s.treasury), 400);
    assert_eq!(s.lending.get_pool_balance(), 600);
}

#[test]
fn test_withdraw_pool_never_touches_accrued_interest() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    s.lending.request_loan(&user, &1_000, &1);
    s.token_admin.mint(&user, &1_050);
    s.lending.repay(&user, &1_050); // pool = 10_050, accrued = 50

    // Pedir más que la liquidez libre retira solo el principal del pool.
    let withdrawn = s.lending.withdraw_pool(&1_000_000);

    assert_eq!(withdrawn, 10_000);
    assert_eq!(s.lending.get_accrued_interest(), 50);
    assert_eq!(s.lending.get_pool_balance(), 50);
    assert_eq!(s.token.balance(&s.treasury), 10_000);
}

#[test]
fn test_withdraw_pool_fails_when_only_interest_remains() {
    let s = setup();
    fund(&s, 10_000);
    let user = user_with_tier(&s, 1);
    s.lending.request_loan(&user, &1_000, &1);
    s.token_admin.mint(&user, &1_050);
    s.lending.repay(&user, &1_050);
    s.lending.withdraw_pool(&10_000);

    // El contrato solo tiene el interés acumulado: no hay liquidez libre.
    let res = s.lending.try_withdraw_pool(&1);
    assert!(res.is_err());
    assert_eq!(s.lending.get_accrued_interest(), 50);
}

#[test]
fn test_withdraw_pool_rejects_non_treasury_caller() {
    let s = setup();
    fund(&s, 1_000);
    let attacker = Address::generate(&s.env);
    s.env.mock_auths(&[MockAuth {
        address: &attacker,
        invoke: &MockAuthInvoke {
            contract: &s.lending_addr,
            fn_name: "withdraw_pool",
            args: (100i128,).into_val(&s.env),
            sub_invokes: &[],
        },
    }]);
    let res = s.lending.try_withdraw_pool(&100);
    assert!(res.is_err());
}

#[test]
fn test_withdraw_pool_rejects_zero_amount() {
    let s = setup();
    fund(&s, 1_000);
    let res = s.lending.try_withdraw_pool(&0);
    assert!(res.is_err());
}
