// =====================================================================
// NUVEM: liga o site ao Supabase
//
// O jeito que funciona:
// 1. Confere se você está logada (se não, manda pra tela de entrar).
// 2. PUXA da nuvem os seus caderninhos (agenda, críticas, gastos, meses
//    fechados) e põe no localStorage, como sempre foi.
// 3. Só DEPOIS carrega os scripts da página (agenda.js, criticas.js...).
//    Eles continuam lendo e escrevendo no localStorage, sem saber da nuvem.
// 4. Um "porteiro" fica na porta do localStorage: toda vez que um script
//    guarda um caderninho, o porteiro manda uma cópia pra nuvem.
//
// Sem internet: tudo continua funcionando neste aparelho, e o que mudou
// fica numa fila ("pendentes") pra subir quando a internet voltar.
// =====================================================================


// =====================================================================
// 1. FUNÇÕES
// =====================================================================

// --- Ajudantes ---

function lerDoNavegador(chave) {
    return JSON.parse(localStorage.getItem(chave));
}

// Guarda no localStorage SEM passar pelo porteiro (usado quando o dado
// veio da nuvem: não faz sentido mandar de volta pra lá)
function guardarSemEnviar(chave, valor) {
    guardarNoNavegador.call(localStorage, chave, JSON.stringify(valor));
}

function lerPendentes() {
    return JSON.parse(localStorage.getItem("nuvemPendentes")) || [];
}

function marcarPendente(chave, pendente) {
    let pendentes = lerPendentes().filter(function (c) { return c !== chave; });
    if (pendente) {
        pendentes.push(chave);
    }
    guardarNoNavegador.call(localStorage, "nuvemPendentes", JSON.stringify(pendentes));
}

// Está vazio? (lista sem nada, objeto sem nada, ou nem existe)
function vazio(valor) {
    if (valor === null || valor === undefined) {
        return true;
    }
    if (Array.isArray(valor)) {
        return valor.length === 0;
    }
    return Object.keys(valor).length === 0;
}

// Junta o que está no aparelho com o que está na nuvem, sem perder nada.
// Listas (agenda, críticas, gastos): junta pelo id; se o mesmo id estiver
// nos dois, vale o da nuvem. Objetos (meses fechados): junta as chaves.
function juntar(doAparelho, daNuvem) {
    if (Array.isArray(daNuvem)) {
        const porId = {};
        for (const item of doAparelho || []) {
            porId[item.id] = item;
        }
        for (const item of daNuvem) {
            porId[item.id] = item;
        }
        return Object.values(porId);
    }
    return { ...(doAparelho || {}), ...daNuvem };
}

// --- Enviar e puxar ---

// Manda UM caderninho pra nuvem (cria ou atualiza a linha dele)
async function enviarParaNuvem(chave) {
    const valor = lerDoNavegador(chave);
    mostrarSituacao("salvando");
    const { error } = await nuvem.from("caderninhos").upsert({
        user_id: usuarioAtual.id,
        chave: chave,
        valor: valor === null ? [] : valor,
        atualizado_em: new Date().toISOString()
    });

    if (error) {
        console.warn("Nuvem: não consegui enviar", chave, error.message);
        marcarPendente(chave, true);          // tenta de novo depois
        mostrarSituacao("offline");
        return false;
    }
    marcarPendente(chave, false);
    mostrarSituacao("salvo");
    return true;
}

// Tenta enviar tudo que ficou na fila (mudanças feitas sem internet)
async function enviarPendentes() {
    for (const chave of lerPendentes()) {
        await enviarParaNuvem(chave);
    }
}

// Puxa os caderninhos da nuvem pro localStorage.
// Devolve true se alguma coisa mudou neste aparelho.
async function puxarDaNuvem(usuario) {
    const { data, error } = await nuvem.from("caderninhos").select("chave, valor");
    if (error) {
        console.warn("Nuvem: não consegui puxar os dados", error.message);
        mostrarSituacao("offline");
        return false;
    }

    // Primeira vez deste aparelho com esta conta? Então junta (não substitui)
    const primeiraVez = localStorage.getItem("nuvemConta") !== usuario.id;
    const pendentes = lerPendentes();
    let mudou = false;

    for (const chave of CHAVES_DA_NUVEM) {
        const linha = data.find(function (l) { return l.chave === chave; });
        const doAparelho = lerDoNavegador(chave);

        // Mudou aqui sem internet e ainda não subiu: o aparelho manda
        if (pendentes.includes(chave)) {
            continue;
        }

        if (linha === undefined) {
            // A nuvem ainda não tem: leva o que está no aparelho (a "mudança")
            if (!vazio(doAparelho)) {
                await enviarParaNuvem(chave);
            }
        } else if (primeiraVez && !vazio(doAparelho)) {
            const juntos = juntar(doAparelho, linha.valor);
            guardarSemEnviar(chave, juntos);
            await enviarParaNuvem(chave);
            mudou = true;
        } else if (JSON.stringify(doAparelho) !== JSON.stringify(linha.valor)) {
            guardarSemEnviar(chave, linha.valor);
            mudou = true;
        }
    }

    guardarNoNavegador.call(localStorage, "nuvemConta", usuario.id);
    mostrarSituacao("salvo");
    return mudou;
}

// --- Carregar a página ---

// Coloca os scripts da página, um depois do outro, na ordem certa
function carregarScriptsDaPagina() {
    const lista = SCRIPTS_DA_PAGINA.split(" ").filter(Boolean);
    function proximo(i) {
        if (i >= lista.length) {
            return;
        }
        const script = document.createElement("script");
        script.src = lista[i];
        script.addEventListener("load", function () {
            proximo(i + 1);
        });
        document.body.appendChild(script);
    }
    proximo(0);
}

// --- O selo que mostra se está tudo salvo ---

function desenharSelo(usuario) {
    selo = document.createElement("div");
    selo.classList.add("selo-nuvem");

    const texto = document.createElement("span");
    texto.classList.add("selo-texto");
    selo.appendChild(texto);

    const sair = document.createElement("button");
    sair.type = "button";
    sair.textContent = "Sair";
    sair.title = `Conectada como ${usuario.email}`;
    sair.addEventListener("click", async function () {
        await nuvem.auth.signOut();
        location.href = "entrar.html";
    });
    selo.appendChild(sair);

    document.body.appendChild(selo);
}

function mostrarSituacao(situacao) {
    if (selo === null) {
        return;
    }
    const textos = {
        salvando: "☁ Salvando…",
        salvo: "☁ Tudo salvo na nuvem",
        offline: "⚠ Sem internet: salvo só neste aparelho"
    };
    selo.querySelector(".selo-texto").textContent = textos[situacao];
    selo.dataset.situacao = situacao;
}

// --- A trava da digital (como app de banco) ---

// Precisa pedir a digital agora? Só se ela foi ativada neste aparelho E
// o app acabou de ser ABERTO. Como saber? Toda vez que uma página do app
// fecha (trocar de aba ou fechar o app), anotamos a hora em "ultimoUso".
// Trocar de página leva 1 ou 2 segundos; se passou mais que isso, é porque
// o app foi fechado e aberto de novo.
const SEGUNDOS_ENTRE_PAGINAS = 20;

function precisaDestravar() {
    if (localStorage.getItem("digitalAtiva") !== "sim" || window.PublicKeyCredential === undefined) {
        return false;
    }
    const ultimoUso = Number(localStorage.getItem("ultimoUso") || 0);
    return Date.now() - ultimoUso > SEGUNDOS_ENTRE_PAGINAS * 1000;
}

function anotarUso() {
    guardarNoNavegador.call(localStorage, "ultimoUso", Date.now());
}

// Cobre a tela e só libera depois da digital. A conferência é feita pelo
// próprio celular (o mesmo "passkey" do login), então funciona até offline.
function destravar() {
    return new Promise(function (liberar) {
        const trava = document.createElement("div");
        trava.classList.add("trava-app");
        trava.innerHTML = `
            <img src="imagens/logoTerciarioAmarelo2.png" alt="Assento no Corredor">
            <button type="button" class="botao-destravar"><span aria-hidden="true">☝</span> Destravar com a digital</button>
            <p class="mensagem-trava"></p>
            <button type="button" class="botao-usar-senha">Usar e-mail e senha</button>`;
        document.body.appendChild(trava);
        document.documentElement.classList.add("travado");      // esconde a página por trás

        const mensagem = trava.querySelector(".mensagem-trava");

        async function pedirDigital() {
            mensagem.textContent = "";
            try {
                await navigator.credentials.get({
                    publicKey: {
                        challenge: crypto.getRandomValues(new Uint8Array(32)),
                        rpId: location.hostname,
                        userVerification: "required",          // obriga digital/rosto/PIN
                        timeout: 60000
                    }
                });
                anotarUso();
                trava.remove();
                document.documentElement.classList.remove("travado");
                liberar();
            } catch (erro) {
                mensagem.textContent = "Não deu certo. Toque no botão pra tentar de novo.";
            }
        }

        trava.querySelector(".botao-destravar").addEventListener("click", pedirDigital);
        trava.querySelector(".botao-usar-senha").addEventListener("click", async function () {
            await nuvem.auth.signOut();
            location.href = "entrar.html";
        });

        pedirDigital();                                         // já pede assim que abre
    });
}

// O app foi pro fundo (outro app por cima) e voltou: se ficou fora mais de
// 1 minuto, trava de novo
const MINUTOS_NO_FUNDO = 1;
function passouDoTempo() {
    const ultimoUso = Number(localStorage.getItem("ultimoUso") || 0);
    return Date.now() - ultimoUso > MINUTOS_NO_FUNDO * 60 * 1000;
}

// --- Começo ---

async function comecar() {
    const { data } = await nuvem.auth.getSession();
    if (data.session === null) {
        // Não está logada: vai pra tela de entrar e depois volta pra cá
        const aqui = location.pathname.split("/").pop() || "index.html";
        location.href = "entrar.html?volta=" + encodeURIComponent(aqui + location.hash);
        return;
    }
    const usuario = data.session.user;
    usuarioAtual = usuario;

    if (precisaDestravar()) {
        await destravar();
    }

    desenharSelo(usuario);
    await enviarPendentes();
    await puxarDaNuvem(usuario);
    carregarScriptsDaPagina();

    // Voltou pra esta aba depois de um tempo (ou a internet voltou):
    // confere se mudou alguma coisa em outro aparelho
    document.addEventListener("visibilitychange", async function () {
        if (document.visibilityState === "hidden") {
            anotarUso();
            return;
        }
        if (document.visibilityState === "visible") {
            // Ficou muito tempo no fundo: pede a digital de novo
            if (localStorage.getItem("digitalAtiva") === "sim" && passouDoTempo()) {
                await destravar();
            }
            await enviarPendentes();
            if (await puxarDaNuvem(usuario)) {
                location.reload();            // mudou lá fora: mostra o novo
            }
        }
    });
    window.addEventListener("online", enviarPendentes);

    // Saindo desta página (trocando de aba ou fechando o app): anota a hora
    window.addEventListener("pagehide", anotarUso);
}


// =====================================================================
// 2. CONSTANTES
// =====================================================================

// Os caderninhos que vão pra nuvem (os rascunhos de passagem e o Estúdio, não)
const CHAVES_DA_NUVEM = ["agenda", "criticas", "roles", "mesesFechados"];

// Quais scripts a página quer carregar depois da nuvem (vem do HTML:
// <script src="nuvem.js" data-scripts="agenda.js"></script>)
const SCRIPTS_DA_PAGINA = document.currentScript.dataset.scripts || "";

let selo = null;
let usuarioAtual = null;                 // quem está logada (o Supabase diz)

// O porteiro: guardamos a função original do localStorage e colocamos
// uma nova no lugar, que faz a mesma coisa E avisa a nuvem
const guardarNoNavegador = Storage.prototype.setItem;
Storage.prototype.setItem = function (chave, valor) {
    guardarNoNavegador.call(this, chave, valor);
    if (this === localStorage && CHAVES_DA_NUVEM.includes(chave)) {
        enviarParaNuvem(chave);
    }
};


// =====================================================================
// 3. AO ABRIR A PÁGINA
// =====================================================================

comecar();
