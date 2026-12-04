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
    await oferecerDigital();
    location.href = paginaDeVolta();
}

// Entrar com a digital (ou o rosto): o celular confere quem é você
// e o Supabase reconhece a conta pela "passkey" guardada no aparelho
async function entrarComDigital() {
    mensagemEntrar.textContent = "Confirme com a digital…";
    const { error } = await nuvem.auth.signInWithPasskey();

    if (error) {
        if (error.code === "webauthn_credential_not_found" || error.message.includes("not found")) {
            mensagemEntrar.textContent = "A digital ainda não foi ativada neste aparelho. Entre com e-mail e senha uma vez que eu ofereço pra ativar.";
        } else if (error.code === "passkey_disabled") {
            mensagemEntrar.textContent = "O login com digital está desligado no Supabase.";
        } else {
            mensagemEntrar.textContent = "Não deu certo com a digital. Tente de novo ou use e-mail e senha.";
        }
        return;
    }
    localStorage.setItem("digitalAtiva", "sim");
    localStorage.setItem("ultimoUso", Date.now());       // acabou de usar a digital: não pede de novo já
    location.href = paginaDeVolta();
}

// Depois de entrar com senha: pergunta (uma vez por aparelho) se quer usar a digital
async function oferecerDigital() {
    if (!temDigital || localStorage.getItem("digitalPerguntada") === "sim") {
        return;
    }
    localStorage.setItem("digitalPerguntada", "sim");

    const quer = confirm("Quer entrar com a digital da próxima vez, neste aparelho?");
    if (!quer) {
        return;
    }
    const { error } = await nuvem.auth.registerPasskey();
    if (!error) {
        localStorage.setItem("digitalAtiva", "sim");     // a trava do app passa a valer aqui
        localStorage.setItem("ultimoUso", Date.now());
    }
    if (error) {
        console.warn("Digital: não consegui ativar", error.message);
        alert("Não consegui ativar a digital agora. Você pode tentar de novo depois: é só sair e entrar com a senha.");
        localStorage.removeItem("digitalPerguntada");
    }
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
const botaoDigital = document.querySelector("#botaoDigital");
const ouSenha = document.querySelector("#ouSenha");

// O aparelho sabe usar passkey (digital, rosto, PIN)?
const temDigital = window.PublicKeyCredential !== undefined;

formEntrar.addEventListener("submit", entrar);
botaoCriar.addEventListener("click", criarConta);
botaoDigital.addEventListener("click", entrarComDigital);


// =====================================================================
// 3. AO ABRIR A PÁGINA
// =====================================================================

// Mostra o botão da digital só onde ela existe
if (temDigital) {
    botaoDigital.hidden = false;
    ouSenha.hidden = false;
}

// Já está logada? Vai direto
nuvem.auth.getSession().then(function (resposta) {
    if (resposta.data.session !== null) {
        location.href = paginaDeVolta();
    }
});
