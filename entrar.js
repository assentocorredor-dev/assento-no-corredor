// =====================================================================
// ENTRAR: login com e-mail e senha no Supabase
// =====================================================================


// =====================================================================
// 1. FUNÇÕES
// =====================================================================

// Pra onde voltar depois de entrar (a página que mandou pra cá)
function paginaDeVolta() {
    const volta = new URLSearchParams(location.search).get("volta");
    // Só aceita páginas daqui do site (nada de endereço de fora)
    if (volta === null || volta.includes("//") || volta.includes(":")) {
        return "index.html";
    }
    return volta;
}

async function entrar(evento) {
    evento.preventDefault();
    mensagemEntrar.textContent = "Entrando…";

    const { error } = await nuvem.auth.signInWithPassword({
        email: campoEmail.value.trim(),
        password: campoSenha.value
    });

    if (error) {
        mensagemEntrar.textContent = traduzirErro(error.message);
        return;
    }
    location.href = paginaDeVolta();
}

async function criarConta() {
    if (!formEntrar.reportValidity()) {
        return;                                   // e-mail ou senha faltando
    }
    mensagemEntrar.textContent = "Criando a conta…";

    const { data, error } = await nuvem.auth.signUp({
        email: campoEmail.value.trim(),
        password: campoSenha.value,
        options: { emailRedirectTo: location.href.split("?")[0] }
    });

    if (error) {
        mensagemEntrar.textContent = traduzirErro(error.message);
        return;
    }
    // Se o Supabase pede confirmação por e-mail, ainda não tem sessão
    if (data.session === null) {
        mensagemEntrar.textContent = "Conta criada! Confira o seu e-mail, clique no link de confirmação e depois entre aqui.";
        return;
    }
    location.href = paginaDeVolta();
}

// As mensagens do Supabase vêm em inglês: as mais comuns em português
function traduzirErro(mensagem) {
    const traducoes = {
        "Invalid login credentials": "E-mail ou senha incorretos.",
        "Email not confirmed": "Falta confirmar o e-mail: procure o link na sua caixa de entrada.",
        "User already registered": "Esse e-mail já tem conta. É só entrar.",
        "Signups not allowed for this instance": "Criar conta está desligado (só você usa o app)."
    };
    return traducoes[mensagem] || "Não deu certo: " + mensagem;
}


// =====================================================================
// 2. CONSTANTES E EVENTOS
// =====================================================================

const formEntrar = document.querySelector("#formEntrar");
const campoEmail = document.querySelector("#email");
const campoSenha = document.querySelector("#senha");
const botaoCriar = document.querySelector("#botaoCriar");
const mensagemEntrar = document.querySelector("#mensagemEntrar");

formEntrar.addEventListener("submit", entrar);
botaoCriar.addEventListener("click", criarConta);


// =====================================================================
// 3. AO ABRIR A PÁGINA
// =====================================================================

// Já está logada? Vai direto
nuvem.auth.getSession().then(function (resposta) {
    if (resposta.data.session !== null) {
        location.href = paginaDeVolta();
    }
});
