// =====================================================================
// 1. FUNÇÕES
// =====================================================================

// --- Ajudantes ---

// Devolve a data de hoje no formato "2026-12-03" (igual às fichas guardadas)
function hojeEmTexto() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
}

// Escreve "1 sessão" ou "3 sessões": singular ou plural conforme o número
function contar(numero, singular, plural) {
    if (numero === 1) {
        return `1 ${singular}`;
    }
    return `${numero} ${plural}`;
}

// Deixa o nome comparável: sem espaços sobrando e tudo minúsculo
function normalizar(texto) {
    return texto.trim().toLowerCase();
}

// --- Principais ---

// "Bom dia / Boa tarde / Boa noite" + a data por extenso
function escreverSaudacao() {
    const agora = new Date();
    const hora = agora.getHours();

    let cumprimento = "Boa noite";
    if (hora >= 5 && hora < 12) {
        cumprimento = "Bom dia";
    } else if (hora >= 12 && hora < 18) {
        cumprimento = "Boa tarde";
    }

    saudacao.textContent = `${cumprimento}, ${NOME}`;

    // "quinta-feira, 3 de dezembro"
    dataDeHoje.textContent = agora.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });
}

// Preenche o textinho de cada atalho com números de verdade
function escreverInfos() {
    const hoje = hojeEmTexto();

    // Títulos que já têm crítica (pra saber quais sessões ainda esperam)
    const jaCriticados = criticas.map(function (critica) {
        return normalizar(critica.titulo);
    });

    let esperando = 0;
    let proximas = 0;

    for (const sessao of agenda) {
        if (sessao.data >= hoje) {
            proximas++;
        } else if (!jaCriticados.includes(normalizar(sessao.filme))) {
            esperando++;
        }
    }

    if (esperando > 0) {
        infoCriticas.textContent = `${contar(esperando, "sessão esperando", "sessões esperando")} crítica`;
    }

    if (proximas > 0) {
        infoAgenda.textContent = `Agenda · ${contar(proximas, "próxima", "próximas")}`;
    }

    // Soma só os gastos do mês atual ("2026-12" = os 7 primeiros caracteres)
    const mesAtual = hoje.slice(0, 7);
    let totalDoMes = 0;
    for (const role of gastos) {
        if (role.data.startsWith(mesAtual)) {
            totalDoMes += role.gasto;
        }
    }

    if (totalDoMes > 0) {
        const nomeDoMes = new Date().toLocaleDateString("pt-BR", { month: "long" });
        const valor = totalDoMes.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
        infoGastos.textContent = `${valor} em ${nomeDoMes}`;
    }
}

// Mostra a sessão mais próxima de hoje (ou deixa a mensagem de vazio)
function desenharProximaSessao() {
    const hoje = hojeEmTexto();

    const futuras = agenda.filter(function (sessao) {
        return sessao.data >= hoje;
    });

    if (futuras.length === 0) {
        return;
    }

    // Ordena por data e hora; a primeira da fila é a próxima
    futuras.sort(function (a, b) {
        return (a.data + a.hora).localeCompare(b.data + b.hora);
    });
    const sessao = futuras[0];

    const dataObj = new Date(sessao.data + "T00:00");
    const mes = dataObj.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
    const semana = dataObj.toLocaleDateString("pt-BR", { weekday: "long" });

    let quando = semana;
    if (sessao.data === hoje) {
        quando = "hoje";
    }

    proximaSessao.innerHTML = `
        <div class="dia">
            <span class="num">${sessao.data.slice(8, 10)}</span>
            <span class="mes">${mes}</span>
        </div>
        <div>
            <h3></h3>
            <p class="suave"></p>
        </div>`;

    // O nome e o local entram com textContent (assim nenhum texto vira HTML)
    proximaSessao.querySelector("h3").textContent = sessao.filme;
    proximaSessao.querySelector(".suave").textContent = `${sessao.local} · ${quando}, ${sessao.hora}`;
}

// Mostra a crítica com a data mais recente, com a nota em poltronas
function desenharUltimaCritica() {
    if (criticas.length === 0) {
        return;
    }

    // Copia a lista ([...]) pra não mudar a ordem da original
    const ordenadas = [...criticas].sort(function (a, b) {
        return b.data.localeCompare(a.data);
    });
    const critica = ordenadas[0];

    ultimaCritica.textContent = "";

    const titulo = document.createElement("h3");
    titulo.textContent = critica.titulo;
    ultimaCritica.appendChild(titulo);

    const nota = document.createElement("div");
    nota.classList.add("nota");
    for (let i = 1; i <= 5; i++) {
        const poltrona = document.createElement("img");
        poltrona.src = "imagens/poltronaAmarelo.png";
        poltrona.alt = "";
        if (i > critica.nota) {
            poltrona.classList.add("vazia");
        }
        nota.appendChild(poltrona);
    }
    ultimaCritica.appendChild(nota);
}

// Ao clicar em "Nova crítica": deixa um bilhete pra página de Críticas
// já abrir com o formulário aberto (o mesmo truque que a Agenda usa)
function abrirNovaCritica() {
    const bilhete = { filme: "", data: hojeEmTexto() };
    localStorage.setItem("rascunhoCritica", JSON.stringify(bilhete));
}


// =====================================================================
// 2. CONSTANTES E EVENTOS
// =====================================================================

const NOME = "Flávia";

const saudacao = document.querySelector("#saudacao");
const dataDeHoje = document.querySelector("#dataDeHoje");
const infoCriticas = document.querySelector("#infoCriticas");
const infoAgenda = document.querySelector("#infoAgenda");
const infoGastos = document.querySelector("#infoGastos");
const proximaSessao = document.querySelector("#proximaSessao");
const ultimaCritica = document.querySelector("#ultimaCritica");
const atalhoCritica = document.querySelector("#atalhoCritica");

// Os três "caderninhos" das outras páginas (só lemos, nunca mudamos)
const agenda = JSON.parse(localStorage.getItem("agenda")) || [];
const criticas = JSON.parse(localStorage.getItem("criticas")) || [];
const gastos = JSON.parse(localStorage.getItem("roles")) || [];

atalhoCritica.addEventListener("click", abrirNovaCritica);


// =====================================================================
// 3. AO ABRIR A PÁGINA
// =====================================================================

escreverSaudacao();
escreverInfos();
desenharProximaSessao();
desenharUltimaCritica();
