/**
 * Spanish (es) — base locale
 * Key naming convention: <namespace>.<section>.<element>
 * Example: common.nav.home, login.errors.popup_blocked
 *
 * Rules:
 *  - Keys are snake_case, semantic, and stable (never change a key, only its value)
 *  - Interpolation uses {{variable}} syntax
 *  - Plurals use _one / _other suffix when needed
 */

const es = {
  // ─── Shared across the whole app ────────────────────────────────────────────
  common: {
    app_name: "Vyn",
    toggle_theme: "Cambiar tema",
    app_tagline: "Stellar Microcredits",
    loading: "Cargando...",
    syncing: "Actualizando…",
    error: "Error",
    close: "Cerrar",
    copy: "Copiar",
    cancel: "Cancelar",
    confirm: "Confirmar",
    save: "Guardar",
    later: "Después",
    done: "Listo",
    retry: "Intentar de nuevo",
    back: "Volver",
    next: "Siguiente",
    skip: "Omitir",
    logout: "Cerrar sesión",
    wallet_connected: "Wallet conectada",
    wallet_not_connected: "Wallet no conectada",
    stellar_testnet: "Stellar Testnet",
    xlm: "XLM",
    usdc: "USDC",
    footer_version: "Vyn v1.0 · Stellar Network",
    footer_protocol: "Protocolo Vyn · Descentralizado",
    footer_stellar: "Stellar Protocol · 2026",
    view_on_network: "Ver en red",
    receipt: "RECIBO",
    view_on_explorer: "Ver en el explorador",
  },

  // ─── Depositar por SPEI (on-ramp Privy) ────────────────────────────────────
  deposit_spei: {
    title: "Depositar por SPEI",
    subtitle: "Transfiere pesos y recibe USDC en tu cuenta",
    amount_label: "¿Cuánto quieres depositar?",
    quote_rate: "Tipo de cambio",
    quote_fee: "Comisión",
    quote_receive: "Recibirás",
    generate_cta: "Generar CLABE de depósito",
    generating: "Generando tu CLABE…",
    clabe_label: "CLABE para tu depósito SPEI",
    clabe_single_use: "CLABE de un solo uso para este depósito. Transfiere el monto exacto desde tu banco.",
    copied: "Copiada",
    you_send: "Tú envías",
    waiting_payment: "Esperando la confirmación de tu transferencia…",
    test_mode_hint: "En modo de prueba, el depósito se confirma solo en unos 30 segundos.",
    payin_failed: "El depósito no se completó. Tu dinero no se movió; intenta de nuevo.",
    payin_refunded: "Tu depósito fue reembolsado. Intenta de nuevo.",
    limit_payin_cap: "El máximo por depósito es de {{max}} USDC.",
    limit_wallet_cap: "Alcanzaste el límite diario de depósitos de tu cuenta. Intenta mañana.",
    limit_global_cap: "Se alcanzó el límite diario de depósitos de Vyn. Intenta mañana.",
    settle_in_review: "Estamos revisando este depósito. No lo repitas: tus fondos no se acreditarán dos veces.",
    settle_rejected: "Este depósito no corresponde a tu cuenta.",
    session_cancelled: "Cancelaste la firma. Sin ella no podemos generar tu CLABE. No se movió dinero.",
    session_failed: "No pudimos confirmar tu wallet. Intenta de nuevo en unos segundos.",
    settling: "Acreditando tus fondos…",
    settling_hint: "Convertimos tu pago a USDC y lo movemos a tu cuenta de ahorro.",
    success_title: "¡Depósito confirmado!",
    success_desc: "Acreditaremos {{usd}} USDC a tu cuenta en unos momentos.",
    success_vault_desc: "{{usd}} USDC se depositaron en tu cuenta de ahorro.",
    success_wallet_desc: "{{usd}} USDC se acreditaron a tu wallet. Puedes depositarlos a tu ahorro cuando quieras.",
    go_home: "Ir al inicio",
    accesly_hint: "Este depósito funciona con tu cuenta de correo o con tu wallet conectada.",
    min_hint: "Mínimo: $10 USD (≈ 175 MXN). Ingresas pesos; verás cuántos USDC recibes.",
    min_error: "El monto mínimo es $10 USD (≈ 175 MXN).",
    no_wallet: "No encontramos tu cuenta. Vuelve a iniciar sesión.",
    generic_error: "No pudimos generar el depósito. Intenta de nuevo.",
    quote_error: "No pudimos cotizar el depósito. Intenta de nuevo en un momento.",
  },

  // ─── Bottom navigation ───────────────────────────────────────────────────────
  nav: {
    home: "Inicio",
    withdrawals: "Retiros",
    history: "Historial",
    profile: "Perfil",
    treasury: "Tesorería",
  },

  // ─── App shell (sidebar / header) ────────────────────────────────────────────
  shell: {
    wallet_mismatch_title: "Cambiaste de cuenta en Freighter",
    wallet_mismatch_description:
      "Tu sesión es con {{expected}} pero Freighter está en {{active}}. Vuelve a {{expected}} en la extensión para continuar tu sesión.",
  },

  // ─── Login / Auth ────────────────────────────────────────────────────────────
  login: {
    wallet_setup_link: "Freighter · LOBSTR · Albedo · xBull — ¿cuál usar?",
    title: "Vínculo",
    accesly_cta: "Entrar con correo",
    accesly_creating: "Creando tu cuenta…",
    accesly_hint: "Con tu correo, Google o tu huella (passkey). Sin frase semilla, sin gas.",
    accesly_popup_hint: "Completa el inicio de sesión en la ventana que apareció.",
    or_divider: "o",
    connect_wallet: "Conectar wallet",
    wallet_picker_title: "Elige tu wallet de Stellar",
    wallet_picker_description:
      "Conéctate con Freighter, Albedo, xBull, Lobstr, Hana o Rabet. Elegirás tu wallet en la siguiente ventana.",
    errors: {
      cancelled: "Conexión cancelada. Puedes intentarlo de nuevo cuando quieras.",
      popup_blocked:
        "El popup fue bloqueado. Permite ventanas emergentes para este sitio e intenta de nuevo.",
      wallet_locked:
        "Tu wallet está bloqueada. Desbloquéala e intenta de nuevo.",
      no_network:
        "Sin conexión a la red. Verifica tu internet e intenta de nuevo.",
      generic:
        "Error de conexión. Verifica que tu wallet esté desbloqueada e intenta de nuevo.",
      privy_failed: "No se pudo iniciar sesión con ese método. Prueba con tu correo.",
    },
  },

  // ─── Onboarding ──────────────────────────────────────────────────────────────
  onboarding: {
    cta_next: "Siguiente",
    cta_start: "¡Vamos allá!",
    cta_skip: "Omitir",
    steps: {
      save: {
        title: "Ahorra poquito a poquito 🐷",
        description:
          "Cada semana guardas una parte de lo que ganas. No importa si es poco — lo que cuenta es la constancia. ¡Tú puedes!",
      },
      reputation: {
        title: "Sube de nivel 🏆",
        description:
          "Con 3 depósitos seguidos alcanzas el Nivel Plata. Así demuestras que eres de fiar y te abres puertas a cosas increíbles.",
      },
      credit: {
        title: "¡Recibe tu crédito! 🎉",
        description:
          "Al llegar a Nivel Plata desbloqueas hasta 300 XLM de crédito. Sin papeleo, sin filas — directo a tu celular.",
      },
    },
  },

  // ─── Home / Index ────────────────────────────────────────────────────────────
  home: {
    balance_title: "Tu ahorro",
    balance_caption: "Incluye tu rendimiento",
    deposit_button: "Depositar",
    action_withdraw: "Retirar",
    action_credit: "Crédito",
    action_history: "Historial",
    wallet_disconnected_title: "Wallet desconectada",
    wallet_disconnected_description:
      "Tu wallet no está disponible. Verifica que Freighter esté instalado y desbloqueado, o usa el botón de reconexión.",
    reconnect: "Reconectar",
    loading_wallet: "Cargando...",
    welcome_title: "¡Bienvenido de nuevo!",
    dashboard_subtitle: "Resumen de tu actividad en Stellar",
    nft_card_title: "Nivel NFT",
    nft_rank_label: "Rango actual",
    nft_next_level: "Siguiente nivel: {{level}}",
    nft_max_level: "Nivel máximo alcanzado",
    ring_no_wallet_title: "Reputación Vínculo",
    ring_no_wallet_desc: "Conecta tu wallet para ver tu nivel",
    ring_locked_short: "Bloq",
    ring_reputation_label: "Reputación",
    ring_path_to_level: "Camino al Nivel {{level}} {{emoji}}",
    ring_max_level_named: "¡Nivel {{level}} Máximo! {{emoji}}",
    ring_locked_desc: "Sigue usando Vyn para desbloquear tu reputación",
    ring_trust_score: "Trust Score: <b>{{score}} pts</b>",
    ring_history: "Historial: <b>{{count}}/{{min}} transacciones</b>",
    ring_claim_nft: "Reclamar NFT {{level}} disponible",
    yield_title: "Rendimiento real",
    yield_subtitle: "Yield generado en el vault DeFindex",
    period_title: "Resumen del periodo",
    period_deposits: "Depósitos",
    period_withdrawals: "Retiros",
    period_volume_in: "Vol. ingresado",
    period_volume_out: "Vol. retirado",
  },

  // ─── Balance card ────────────────────────────────────────────────────────────
  balance: {
    label: "MI AHORRO",
    subtitle: "Saldo disponible en contrato",
    refresh_title: "Actualizar saldo",
  },

  // ─── Credit section ──────────────────────────────────────────────────────────
  credit: {
    title: "Crédito — Nivel {{tier}}",
    badge_onchain: "ON-CHAIN",
    syncing: "Sincronizando con Soroban...",
    locked_title: "Crédito Bloqueado 🔒",
    locked_description:
      "Tu nivel actual es {{tier}}. Reclama tu NFT para desbloquear.",
    anomaly:
      "Puntaje anómalo detectado. Los datos serán revisados antes de habilitar operaciones.",
    debt_label: "Deuda total a pagar",
    expires_in: "Vence en: {{time}}",
    limit_label: "Límite de crédito disponible según tu NFT",
    withdraw_button: "Retirar a mi wallet",
    pay_button: "Pagar {{amount}} {{currency}}",
    load_error_title: "No pudimos cargar tu crédito",
    load_error_description:
      "Es un problema de conexión, no un límite de cero. Intenta de nuevo en unos segundos.",
    retry: "Intentar de nuevo",
    authorizing: "Autorizando...",
    processing: "Procesando...",
    frozen_title: "¡Cuenta congelada!",
    frozen_description: "Tu plazo de pago venció. Deuda pendiente:",
    contact_support: "Contactar a soporte",
    footer_network:
      "El retiro genera una transacción en la red de Stellar.",
    footer_interest:
      "Total a pagar al vencer (1 mes): {{amount}} {{currency}} (incluye 5% interés)",
    tiers: {
      "0": "Bronce",
      "1": "Plata",
      "2": "Oro",
      "3": "Diamante",
      "4": "Platino",
    },
    errors: {
      no_liquidity:
        "No hay liquidez suficiente en el pool para desembolsar este monto ahora. Intenta más tarde o retira un monto menor.",
      active_loan:
        "Ya tienes un préstamo activo. Debes pagarlo antes de solicitar uno nuevo.",
      tier_insufficient:
        "Tu NFT actual no habilita este crédito todavía. Actualiza tu nivel e intenta nuevamente.",
      cancelled: "Cancelaste la firma. No se realizó el retiro.",
      generic:
        "No pudimos procesar el retiro ahora. Intenta nuevamente en unos segundos.",
      connect_wallet: "Conecta tu wallet primero",
      wrong_account: "Cuenta incorrecta. Cambia a {{wallet}} en Freighter",
      repay_generic: "No se pudo realizar el pago. Revisa tus fondos.",
    },
  },

  // ─── Deposit modal ───────────────────────────────────────────────────────────
  deposit: {
    method_title: "Depositar",
    method_subtitle: "Elige cómo quieres agregar fondos.",
    method_wallet_title: "Con wallet",
    method_wallet_desc: "Deposita USDC directo desde tu wallet.",
    method_spei_title: "Por SPEI",
    method_spei_desc: "Paga en pesos por transferencia bancaria.",
    title: "Depositar Ganancias",
    amount_label: "Monto (USDC)",
    confirm_button: "Firmar transacción",
    signing_title: "Preparando contrato...",
    signing_description:
      "Calculando recursos y esperando tu firma.",
    success_title: "¡Depósito exitoso! 🎉",
    success_description: "Se depositaron {{amount}} USDC",
    view_explorer: "Ver en el explorador",
  },

  // ─── Activity list ───────────────────────────────────────────────────────────
  activity: {
    header: "Actividad Reciente",
    empty_title_no_wallet: "Wallet no conectada",
    empty_title_no_activity: "Sin actividad aún",
    empty_description_no_wallet: "Conecta Freighter para ver tu historial",
    empty_description_no_activity: "Realiza tu primer depósito para comenzar",
    tx_deposit: "Depósito a Vínculo",
    tx_savings_withdraw: "Retiro de ahorro",
    tx_loan: "Préstamo recibido",
    tx_repay: "Pago de préstamo",
    tx_mint: "SBT Nivel {{level}}",
    tx_withdrawal: "Retiro de crédito",
  },

  // ─── Wallet setup modal ──────────────────────────────────────────────────────
  wallet_setup: {
    supported_title: "Wallets compatibles",
    footer: "Todas las wallets se conectan a Stellar Testnet. Cambia la red de tu wallet a Testnet antes de conectarte.",
    wallets: {
      freighter: { description: "Extensión oficial de navegador de la Stellar Development Foundation." },
      lobstr: { description: "Wallet de Stellar popular, con extensión de navegador y app móvil. En escritorio, conéctate con la extensión.", limitation: "La firma dentro de la app solo funciona con la extensión de navegador. La app móvil de LOBSTR no admite firma por deep link en este flujo. Instala la extensión de LOBSTR en Chrome o Brave para usarla aquí." },
      albedo: { description: "Firmador web de Stellar: no requiere instalación y funciona en cualquier navegador, incluso en móvil." },
      xbull: { description: "Wallet de Stellar con muchas funciones, disponible como extensión de navegador." },
    },
    description: "Elige cualquiera de estas wallets y luego toca Conectar wallet en la pantalla de inicio para abrir el selector.",
    get_wallet: "Obtener",
    limitation_label: "Nota: ",
    title: "Conecta tu wallet",
    subtitle_albedo: "Vía Albedo (web wallet)",
    subtitle_freighter: "Vía Freighter",
    connect_albedo: "Conectar con Albedo (web)",
    connect_freighter: "Conectar con Freighter",
    freighter_not_detected: "Freighter no detectado",
    freighter_not_detected_description:
      "Instala la extensión o usa Albedo, una wallet web sin instalación.",
    install_freighter_alt: "Instalar Freighter en su lugar",
    install_freighter_link: "¿No tienes Freighter? Descárgala aquí",
    error_cancelled: "Conexión cancelada. Puedes intentarlo de nuevo cuando quieras.",
    error_popup_blocked:
      "El popup fue bloqueado. Permite ventanas emergentes para este sitio e intenta de nuevo.",
    error_wallet_locked:
      "Tu wallet está bloqueada. Desbloquéala e intenta de nuevo.",
    error_no_network:
      "Sin conexión a la red. Verifica tu internet e intenta de nuevo.",
    error_generic:
      "Error de conexión. Verifica que tu wallet esté desbloqueada e intenta de nuevo.",
    error_save: "No se pudo guardar. Intenta de nuevo.",
  },

  // ─── History page ────────────────────────────────────────────────────────────
  history: {
    title: "Historial",
    subtitle: "Últimas 40 transacciones en Stellar",
    syncing: "Sincronizando blockchain...",
    tab_all: "Todas",
    tab_deposits: "Depósitos",
    tab_withdrawals: "Retiros",
    tab_loans: "Préstamos",
    search_placeholder: "Buscar por tipo, monto o dirección...",
    empty_filtered_title: "Sin resultados",
    empty_filtered_description: "No hay transacciones que coincidan con este filtro.",
    types_title: "Tipos de transacciones",
    types_total: "Total",
    empty_title_no_wallet: "Wallet no conectada",
    empty_title_no_txs: "Sin transacciones",
    empty_description_no_wallet: "Conecta Freighter para ver tu historial",
    empty_description_no_txs: "Tus depósitos y retiros aparecerán aquí",
    tx_deposit: "Depósito a Vínculo",
    tx_withdrawal: "Retiro de Crédito",
    summary_title: "Resumen del Periodo",
    summary_deposits: "Depósitos",
    summary_volume_in: "Volumen Ingresado",
    summary_withdrawals: "Retiros",
    summary_volume_out: "Volumen Retirado",
  },

  // ─── Profile page ────────────────────────────────────────────────────────────
  profile: {
    title: "Perfil",
    subtitle: "Gestiona tu cuenta y preferencias",
    limits_title: "Límites y nivel",
    limit_daily: "Límite diario de retiro",
    limit_monthly: "Límite mensual de retiro",
    stat_savings: "USDC Ahorro",
    stat_credit: "Crédito XLM",
    stat_nft_level: "Nivel NFT",
    reputation_label: "Reputación Vínculo",
    reputation_unlocked: "✓ LÍMITE AUMENTADO",
    reputation_locked: "Requiere Nivel Plata",
    reputation_max: "Nivel máximo alcanzado",
    reputation_progress: "{{percent}}% al sig. nivel",
    reputation_activity_gate:
      "Mantén tu actividad para desbloquear reputación ({{current}}/{{required}})",
    mint_button_default: "Evaluar y Subir de Nivel (NFT)",
    mint_button_signing: "Firmando en Soroban...",
    mint_button_no_wallet: "Conecta tu wallet para mintear",
    mint_button_no_balance: "Deposita USDC para evaluar",
    mint_button_max_tier: "Nivel máximo alcanzado",
    mint_button_already_has:
      "Ya tienes {{tier}}. Espera al siguiente nivel",
    max_tier_badge: "Nivel Máximo Alcanzado 💎",
    wallet_address_label: "Dirección Stellar",
    wallet_panel_title: "Tu wallet",
    wallet_panel_desc: "Abre tu wallet para ver tus saldos y movimientos.",
    open_wallet: "Abrir wallet",
    open_wallet_hint: "Abre tu extensión de wallet (Freighter) para ver tus saldos.",
    activate_usdc: "Activar USDC",
    usdc_active_label: "USDC activado ✓",
    usdc_ready_title: "USDC ya activado",
    usdc_ready_desc: "Tu wallet ya puede recibir y depositar USDC.",
    usdc_activated_title: "¡USDC activado!",
    usdc_activated_desc: "Tu wallet ya puede recibir y depositar USDC.",
    usdc_retry_faucet: "Reintentar USDC",
    usdc_faucet_failed_title: "USDC de prueba no enviado",
    usdc_faucet_failed_desc: "La trustline quedó activa, pero el USDC de prueba no se pudo enviar. Inténtalo de nuevo en unos segundos.",
    usdc_faucet_no_trustline: "Aún no se ve tu trustline en la red. Espera unos segundos y vuelve a intentar.",
    usdc_faucet_ip_cap: "Tu conexión alcanzó el límite diario de USDC de prueba. Intenta mañana.",
    usdc_faucet_global_cap: "Se acabó el USDC de prueba de hoy. Intenta mañana.",
    usdc_faucet_in_review: "Estamos revisando este envío. No hace falta que lo repitas.",
    usdc_already_claimed_title: "USDC de prueba ya reclamado",
    usdc_already_claimed_desc: "Esta wallet ya recibió el USDC de prueba.",
    usdc_account_not_funded: "Tu cuenta aún no existe en la red (sin XLM). Inténtalo de nuevo en unos segundos; si persiste, fondéala con XLM de testnet.",
    usdc_popup_blocked: "Tu navegador bloqueó la ventana de Albedo. Permite las ventanas emergentes para este sitio y vuelve a pulsar Activar USDC.",
    access_title: "Métodos de acceso",
    access_desc: "Todos te llevan a la misma cuenta y a la misma wallet.",
    google_link_hint: "Vincula tu cuenta de Google para entrar también con ella.",
    google_link_button: "Vincular Google",
    google_linked: "Google vinculado",
    google_link_title: "Vincular Google",
    google_link_taken:
      "Esa cuenta de Google ya está registrada como otra cuenta de Vyn, así que no se puede vincular aquí.",
    google_link_error: "No se pudo vincular Google. Inténtalo de nuevo en unos segundos.",
    passkey_title: "Acceso con huella",
    passkey_desc:
      "Entra más rápido con la huella, la cara o el PIN de tu celular. Si cambias de celular, recuperas tu cuenta con tu correo.",
    passkey_button: "Activar acceso con huella",
    passkey_enabled: "Acceso con huella activado",
    passkey_enabled_desc:
      "Para entrar, toca «Entrar con correo» y elige la opción de passkey. Tu correo sigue sirviendo para recuperar la cuenta.",
    passkey_add_another: "Agregar en otro dispositivo",
    passkey_error: "No se pudo abrir el registro de la huella. Inténtalo de nuevo en unos segundos.",
    menu_notifications: "Notificaciones",
    menu_help: "Centro de ayuda",
    menu_logout: "Cerrar sesión",
    toast_minted_title: "NFT minteado con éxito",
    toast_minted_description: "Subiste a nivel {{level}}.",
    session_title: "Confirma que la wallet es tuya",
    session_cancelled: "Cancelaste la firma. Sin ella no podemos mintear tu nivel. No se movió dinero.",
    session_failed: "No pudimos confirmar tu wallet. Intenta de nuevo en unos segundos.",
    session_cancelled_faucet: "Cancelaste la firma. USDC quedó activado, pero sin la firma no podemos enviarte el USDC de prueba.",
    toast_error_connection_title: "Conexión inestable",
    toast_error_connection_description:
      "No pudimos conectar con la red de Stellar. Intenta nuevamente en unos segundos.",
    mint_feedback: {
      insufficient_level_title: "Aún no alcanzas el siguiente nivel",
      insufficient_level_description: "Sigue ahorrando y vuelve a intentar.",
      already_minted_title: "Nivel ya minteado",
      already_minted_description:
        "Ya tienes el NFT {{level}}. Sube tu reputación para mintear el siguiente nivel.",
      generic_title: "No se pudo mintear",
      generic_description:
        "No pudimos mintear tu NFT en este momento. Inténtalo nuevamente en unos segundos.",
    },
  },

  // ─── Withdrawals / Retiros page ──────────────────────────────────────────────
  withdrawals: {
    title: "Retiros",
    subtitle: "Envía fondos a tu wallet",
    available_balance: "Saldo disponible",
    withdraw_button: "Retirar",
    limit_label: "Límite de retiro (diario)",
    limit_increase: "Aumentar límite",
    limit_soon: "Próximamente",
    yield_card_title: "Rendimiento real",
    yield_card_description: "Tu apartado genera yield en el vault DeFindex",
    yield_label: "Generado",
    method_step_title: "1. Selecciona el método de retiro",
    method_usdc_title: "USDC",
    method_usdc_desc: "Red Stellar",
    method_spei_title: "SPEI / Transferencia MXN",
    method_spei_desc: "A cuenta bancaria mexicana",
    method_moneygram_title: "MoneyGram",
    method_moneygram_desc: "Efectivo en locales",
    coming_soon: "Próximamente",
    roadmap_note: "El retiro a pesos (MXN) vía SPEI y MoneyGram en efectivo llegará pronto.",
    info_title: "Información sobre retiros",
    info_processing_title: "Tiempo de procesamiento",
    info_processing_desc: "Usualmente de 5 a 15 minutos",
    info_network_title: "Red utilizada",
    info_network_desc: "Stellar Network (Testnet)",
    modal_withdraw_title: "Retirar fondos",
    modal_withdraw_subtitle: "Indica la cantidad que deseas enviar a tu wallet",
    modal_address_label: "Dirección de destino (Stellar)",
    modal_address_use_current: "Usar billetera actual",
    modal_address_note: "El retiro se procesa hacia tu wallet conectada.",
    modal_network_fee_note: "La tarifa de red se mostrará al firmar la transacción.",
    saved_addr_title: "Direcciones guardadas",
    saved_addr_soon: "Próximamente…",
    saved_addr_empty: "Guarda direcciones frecuentes para retiros más rápidos.",
    modal_confirm_button: "Confirmar retiro",
    modal_all_button: "TODO",
    modal_signing: "Procesando...",
    modal_success_title: "¡Retiro exitoso!",
    modal_error_title: "No se pudo completar",
    error_insufficient: "Saldo insuficiente",
    min_hint_wallet: "Mínimo: 1 USDC ($1 USD)",
    min_wallet_error: "El monto mínimo es 1 USDC ($1 USD)",
    spei: {
      kyc_title: "Verificación de identidad",
      kyc_desc: "Para retirar a una cuenta bancaria mexicana necesitas verificar tu identidad (KYC) una sola vez.",
      kyc_button: "Simular KYC",
      kyc_done: "Identidad verificada",
      demo_note: "Modo demo: se usa una cuenta SPEI de prueba (sandbox).",
      clabe_label: "CLABE destino",
      clabe_locked_label: "CLABE destino (predefinida)",
      modal_title: "Retirar a SPEI",
      modal_subtitle: "Tu saldo se retira y te llega en pesos a tu cuenta",
      min_hint: "Mínimo: 10 USDC ($10 USD). Ingresas USDC; abajo ves cuántos pesos recibes.",
      quote_receive: "Recibirás",
      quote_rate: "Tipo de cambio",
      quote_fee: "Comisión",
      quote_blindpay_fee: "Comisión BlindPay",
      quote_platform_fee: "Comisión de plataforma",
      quote_total_receive: "Total a recibir",
      quote_loading: "Calculando...",
      kyc_verifying: "Verificando identidad…",
      kyc_completed: "Verificación completada",
      confirm_button: "Retirar a SPEI",
      signing_withdraw: "Firma el retiro de tu saldo en tu wallet...",
      sending: "Enviando tu dinero por SPEI...",
      success_title: "¡SPEI enviado!",
      success_desc: "{{mxn}} MXN en camino a tu cuenta bancaria.",
      success_eta: "Llega en minutos · vía {{provider}}",
      error_title: "No se pudo enviar el SPEI",
      min_error: "El monto mínimo es 10 USDC (BlindPay exige ≥ $10 USD por SPEI)",
      no_wallet: "Conecta tu wallet y espera la cotización antes de retirar.",
      signing_session: "Firma en tu wallet para confirmar que es tuya...",
      session_cancelled: "Cancelaste la firma. No se movió dinero.",
      session_failed: "No pudimos confirmar tu wallet. Intenta de nuevo en unos segundos.",
      signing_payment: "Firma el envío de tu USDC a Vyn para el SPEI...",
      payment_cancelled: "No se envió el USDC. Sigue en tu wallet; puedes reintentar.",
      payout_error: "No se pudo crear el SPEI. Tu USDC ya llegó a Vyn: no lo envíes otra vez y contáctanos si no se resuelve.",
      funding_not_found: "Aún no vemos tu pago en la red. Espera unos segundos y reintenta.",
      funding_failed: "Tu pago de USDC no se completó en la red.",
      funding_expired: "Tu pago de USDC tiene más de 15 minutos. Contáctanos para devolverlo.",
      funding_invalid: "Ese pago no corresponde a un retiro SPEI de Vyn.",
      funding_wrong_sender: "Ese pago no salió de tu wallet.",
      funding_insufficient: "El pago es menor que el monto del retiro.",
      funding_already_used: "Ese pago ya se usó para un retiro.",
      payout_status_processing: "Estado: en proceso.",
      payout_status_on_hold: "Estado: en revisión por el proveedor.",
      payout_status_completed: "Estado: completado.",
      payout_status_failed: "El SPEI falló. Te devolveremos el USDC a tu wallet.",
      payout_status_refunded: "El SPEI se reembolsó. Te devolveremos el USDC a tu wallet.",
    },
  },

  // ─── Notifications page ──────────────────────────────────────────────────────
  notifications: {
    title: "Notificaciones",
    subtitle_unread: "{{count}} sin leer",
    subtitle_read: "Estás al día",
    unread_label: "Sin leer",
    mark_all_read: "Marcar como leídas",
    clear_all: "Borrar todos los avisos",
    delete: "Borrar aviso",
    empty_title: "Sin novedades",
    empty_description:
      "Aquí verás tus depósitos, retiros, préstamos y pagos cuando se confirmen.",
    confirm_clear_all: "¿Borrar todos los avisos?",
    error_title: "No pudimos revisar tu actividad",
    error_description: "Puede que te falten avisos. Tu dinero no se ve afectado.",
    retry: "Reintentar",
    deposit_title: "Depósito confirmado",
    deposit_message: "Entraron {{amount}} {{currency}} a tu ahorro.",
    withdraw_title: "Retiro confirmado",
    withdraw_message: "Salieron {{amount}} {{currency}} de tu ahorro.",
    loan_title: "Préstamo recibido",
    loan_message: "Recibiste {{amount}} {{currency}}.",
    repay_title: "Pago registrado",
    repay_message: "Abonaste {{amount}} {{currency}} a tu préstamo.",
    mint_title: "Nuevo nivel",
    mint_message: "Ahora tienes el nivel {{level}}.",
  },

  // ─── Help / Ayuda page ───────────────────────────────────────────────────────
  help: {
    title: "Centro de ayuda",
    subtitle: "Respuestas sobre tu ahorro, tu nivel y tu crédito",
    testnet_title: "Vyn está en red de pruebas",
    testnet_description:
      "Todo funciona con dinero de prueba, sin valor real. Los contratos aún no tienen una auditoría externa, así que no envíes fondos reales.",
    search_label: "Buscar en la ayuda",
    search_placeholder: "Busca, por ejemplo: retirar, nivel, Freighter",
    no_results_title: "No encontramos respuestas",
    no_results_description: "Prueba con otra palabra o abre un reporte.",
    contact_title: "¿No encontraste tu respuesta?",
    contact_description:
      "Abre un reporte en GitHub con lo que intentabas hacer y lo que pasó. Es público: no incluyas tu correo, tu frase semilla ni tu llave secreta. Nadie de Vyn te las pedirá.",
    contact_cta: "Abrir un reporte",
    copy_details: "Copiar datos para soporte",
    copied_details: "Datos copiados",
    copy_failed: "No se pudo copiar",
    details_hint: "Incluye tu dirección pública y la red. Nunca incluye llaves. Pégalos en tu reporte.",
    resources_section_label: "Enlaces útiles",
    stellar_expert_title: "Stellar Expert",
    stellar_expert_subtitle: "Consulta tus transacciones en la red de pruebas",
    freighter_title: "Freighter",
    freighter_subtitle: "Sitio oficial de la wallet",
    categories: [
      {
        id: "start",
        title: "Primeros pasos",
        items: [
          {
            q: "¿Qué es Vyn?",
            a: "Vyn te ayuda a construir historial financiero con tu propio comportamiento. Ahorras en dólares digitales (USDC), tu constancia te da un nivel, y ese nivel te abre acceso a crédito.",
          },
          {
            q: "¿Necesito una wallet para empezar?",
            a: "No. Puedes entrar con tu correo, Google o una passkey, y Vyn te crea una wallet Stellar. Si ya tienes una, también puedes conectar Freighter, xBull, Lobstr, Hana, Rabet o Albedo.",
          },
          {
            q: "¿Qué significa «Activar USDC»?",
            a: "En Stellar, una cuenta debe aceptar un activo antes de recibirlo. Al activar USDC desde Perfil firmas esa autorización y recibes 2 USDC de prueba, una sola vez por wallet.",
            link: "/perfil",
            link_label: "Ir a Perfil",
          },
          {
            q: "¿Qué es la red de pruebas?",
            a: "Es una versión de Stellar para probar sin riesgo. Su dinero no tiene valor y no se puede cambiar por dinero real. Esa red se reinicia de vez en cuando, así que tus saldos y tu nivel podrían borrarse.",
          },
        ],
      },
      {
        id: "savings",
        title: "Ahorro y rendimiento",
        items: [
          {
            q: "¿Cómo deposito?",
            a: "En Inicio pulsa «Depositar» y elige desde tu wallet o por SPEI. Desde tu wallet firmas la transacción y tu saldo se actualiza cuando la red la confirma.",
            link: "/",
            link_label: "Ir a Inicio",
          },
          {
            q: "¿De dónde sale el rendimiento?",
            a: "Tu ahorro se coloca en un vault de DeFindex y crece conforme ese vault gana valor. En la red de pruebas usa una estrategia de prueba, así que el rendimiento que ves es una demostración, no una promesa de ganancia.",
          },
          {
            q: "¿Cómo retiro mi ahorro?",
            a: "En Retiros elige a tu wallet, con mínimo de 1 USDC, o por SPEI, con mínimo de 10 USDC. El dinero sale del vault cuando firmas la transacción.",
            link: "/retiros",
            link_label: "Ir a Retiros",
          },
          {
            q: "¿El depósito y el retiro por SPEI usan pesos reales?",
            a: "No. SPEI funciona en modo de prueba: el depósito se confirma solo en unos 30 segundos y el retiro va a una cuenta de demostración. Antes de confirmar verás el tipo de cambio y la comisión de esa cotización.",
          },
        ],
      },
      {
        id: "level",
        title: "Tu nivel",
        items: [
          {
            q: "¿Cómo se calcula mi nivel?",
            a: "Se calcula con tus operaciones y con cuánto de lo depositado mantienes ahorrado. Necesitas al menos 3 operaciones. Los puntos para cada nivel son: Plata 50, Oro 150, Diamante 500 y Platino 1,000. Retirar casi todo tu ahorro baja mucho tu puntaje.",
          },
          {
            q: "Ya tengo los puntos. ¿Por qué no subo de nivel?",
            a: "Tienes que reclamarlo. Cuando tu puntaje alcance un nivel nuevo, verás la opción «Reclamar NFT» en Perfil. Necesitas tener saldo en tu ahorro.",
            link: "/perfil",
            link_label: "Ir a Perfil",
          },
          {
            q: "¿Qué es el NFT de nivel?",
            a: "Es un token ligado a tu wallet (SBT) que registra tu nivel en la red. No se puede vender ni transferir.",
          },
        ],
      },
      {
        id: "credit",
        title: "Crédito",
        items: [
          {
            q: "¿Cuánto me pueden prestar?",
            a: "Depende de tu nivel: Plata hasta 300 XLM, Oro hasta 600, Diamante hasta 1,500 y Platino hasta 5,000. Bronce no tiene crédito. Los préstamos de hoy son en XLM, aunque tu ahorro esté en USDC.",
          },
          {
            q: "¿Cuánto cuesta un préstamo?",
            a: "Se cobra un interés fijo de 5% sobre lo que pides. Si pides 300 XLM, pagas 315 XLM.",
          },
          {
            q: "¿Cuándo tengo que pagar?",
            a: "En esta versión de prueba el plazo corre muy rápido: un mes dura 60 segundos, para que puedas probar todo el ciclo. La pantalla te muestra el tiempo restante.",
          },
          {
            q: "Recargué la página y ya no veo mi préstamo",
            a: "Tu préstamo sigue registrado en la red, pero la app todavía no lo vuelve a mostrar después de recargar, y no te dejará pedir otro. Es una falla conocida que estamos corrigiendo. Si necesitas pagarlo, abre un reporte con tus datos de soporte.",
          },
        ],
      },
      {
        id: "safety",
        title: "Seguridad",
        items: [
          {
            q: "¿Mi dinero está seguro?",
            a: "Hoy no hay dinero real en riesgo, porque Vyn funciona en red de pruebas. Tu firma autoriza cada movimiento desde tu wallet, pero ningún contrato inteligente está libre de riesgo: los de Vyn aún no tienen una auditoría externa y el equipo conserva permisos de administración mientras se prueban.",
          },
          {
            q: "¿Vyn me puede pedir mi frase semilla?",
            a: "Nunca. Nadie de Vyn te la pedirá, ni tu llave secreta. Quien te la pida está intentando robar tu wallet, aunque diga que es de soporte.",
          },
          {
            q: "Entré con mi correo. ¿Puedo sacar mi wallet?",
            a: "Sí. Desde Perfil puedes exportar la llave de tu wallet. Guárdala fuera de línea: quien la tenga controla esa wallet.",
            link: "/perfil",
            link_label: "Ir a Perfil",
          },
        ],
      },
      {
        id: "problems",
        title: "Si algo falla",
        items: [
          {
            q: "Mi wallet dice que no tengo fondos o la transacción falla",
            a: "Revisa que tu wallet esté en la red de pruebas (Testnet), que hayas activado USDC y que tengas saldo suficiente. Las comisiones de red se pagan en XLM de prueba.",
          },
          {
            q: "Veo un aviso de que cambié de cuenta",
            a: "Tu wallet tiene seleccionada una cuenta distinta a la de tu sesión. Vuelve a la cuenta que usaste para entrar y no perderás tu sesión.",
          },
          {
            q: "Hice un movimiento y mi saldo no cambia",
            a: "La red tarda unos segundos en confirmar, y el historial puede tardar un poco más. Si pasan unos minutos, recarga la página y busca el movimiento en Historial.",
            link: "/historial",
            link_label: "Ir a Historial",
          },
          {
            q: "No puedo entrar con mi correo o con Google",
            a: "Usa el mismo método con el que creaste tu cuenta. Si aparece un error, intenta otra vez cerrando la ventana de acceso. Si Google dice que pertenece a otra cuenta de Vyn, entra con esa cuenta.",
          },
        ],
      },
    ],
  },

  // ─── NFT Modal ───────────────────────────────────────────────────────────────
  nft_modal: {
    badge: "NFT Acreditado",
    title: "¡Felicidades!",
    subtitle:
      "Tu NFT de reputación ha sido minteado exitosamente en la red Stellar.",
    meta_level: "Nivel Alcanzado",
    meta_deposits: "Historial de Depósitos",
    meta_volume: "Volumen Protegido",
    meta_owner: "Propietario",
    explorer_link: "Ver en StellarExpert",
    accept_button: "Aceptar y Continuar",
    nft_alt: "NFT Nivel {{level}}",
    fallback_level: "Nivel {{level}}",
    fallback_brand: "Vin · Stellar",
  },

  // ─── 404 ─────────────────────────────────────────────────────────────────────
  not_found: {
    title: "404",
    message: "¡Ups! Página no encontrada",
    return_home: "Volver al inicio",
  },
} as const;

export default es;
export type TranslationKeys = typeof es;
