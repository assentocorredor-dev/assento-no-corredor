// =====================================================================
// ONDE FICA A NUVEM (o projeto "assento-no-corredor" no Supabase)
// Esta chave é PÚBLICA: pode ficar no site. Quem protege os dados são as
// regras de segurança do banco (cada pessoa só vê o que é dela).
// NUNCA coloque aqui a chave "secret" / "service_role".
// =====================================================================

const NUVEM_URL = "https://eqjlvcxewaaiykburqgb.supabase.co";
const NUVEM_CHAVE = "sb_publishable_720Ffn0nYefBBj_-BOznUw_BaAhaWK4";

const nuvem = window.supabase.createClient(NUVEM_URL, NUVEM_CHAVE);
