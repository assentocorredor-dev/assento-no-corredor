// =====================================================================
// 1. FUNÇÕES
// =====================================================================

// Responde true/false: "este id já está em alguma ficha?"
function idExistente(id) {
    for (const ficha of memoria) {
        if (ficha.id === id) {
            return true;
        }
    }
    return false;
}

// Gera um id curto que ainda não está em uso
function gerarId() {
    let novoId = Math.random().toString(36).slice(2, 6);

    while (idExistente(novoId)) {
        novoId = Math.random().toString(36).slice(2, 6);
    }

    return novoId;
}

// O formulário serve pra duas coisas: criar um evento novo OU salvar as
// mudanças de um evento que está sendo editado (aí "editandoId" tem o id dele)
function agendarSessao(evento) {
    evento.preventDefault();

    const dados = {
        filme: title.value,
        local: localEvento.value,
        data: dataEvento.value,
        hora: horaEvento.value,
        duracao: Number(duracao.value)
    };

    if (editandoId === null) {
        // Novo: ganha um id e entra na lista
        dados.id = gerarId();
        memoria.push(dados);
    } else {
        // Editando: acha a ficha pelo id e troca os dados dela (o id continua o mesmo)
        const ficha = memoria.find(function (f) {
            return f.id === editandoId;
        });
        Object.assign(ficha, dados);
    }

    localStorage.setItem("agenda", JSON.stringify(memoria));
    sairDaEdicao();
    redesenharAgenda();
}

// Clicou em "Editar": põe os dados do evento no formulário
function editarSessao(ficha) {
    editandoId = ficha.id;

    title.value = ficha.filme;
    localEvento.value = ficha.local;
    dataEvento.value = ficha.data;
    horaEvento.value = ficha.hora;
    duracao.value = ficha.duracao;

    // O formulário avisa que está editando e o botão muda de nome
    avisoEdicao.textContent = `Editando: ${ficha.filme}`;
    avisoEdicao.hidden = false;
    agendarBtn.textContent = "Salvar alterações";
    cancelarEdicao.hidden = false;
    formAgenda.classList.add("editando");

    // Rola até o formulário e já deixa o cursor no primeiro campo
    formAgenda.scrollIntoView({ behavior: "smooth", block: "center" });
    title.focus({ preventScroll: true });
}

// Volta o formulário ao normal (criar evento novo)
function sairDaEdicao() {
    editandoId = null;
    formAgenda.reset();
    avisoEdicao.hidden = true;
    agendarBtn.textContent = "Agendar";
    cancelarEdicao.hidden = true;
    formAgenda.classList.remove("editando");
}

// Desenha UM cartão a partir de uma ficha
function desenharCartao(ficha, lista) {
    const cartao = document.createElement("li"); //1. criar linha
    cartao.classList.add("evento");
    
    const dataObj = new Date(ficha.data + "T00:00"); // transforma data em "2026-11-21"
    const dia = ficha.data.slice(8, 10); // caracteres das posições 8 e 9 do texto (dia '21')
    const mes = dataObj.toLocaleDateString("pt-BR", { month: "short" }); // escreve as partes de data em português
    const semana = dataObj.toLocaleDateString("pt-BR", { weekday: "short" }); //dia da semana abreviado ('sex.')

    const caixaData = document.createElement("div");
    caixaData.classList.add("dia");

    const numero = document.createElement("span");
    numero.classList.add("num");
    numero.textContent = dia;
    caixaData.appendChild(numero);

    const mesSemana = document.createElement("span");
    mesSemana.classList.add("mes");
    mesSemana.textContent = `${mes} ${semana}`;
    caixaData.appendChild(mesSemana);

    cartao.appendChild(caixaData);
    
    const info = document.createElement("div");
    info.classList.add("info");

    const nome = document.createElement("strong");
    nome.textContent = ficha.filme;
    info.appendChild(nome);

    const detalhes = document.createElement("p");
    detalhes.textContent = `${ficha.local} · ${ficha.hora}`;
    info.appendChild(detalhes);

    cartao.appendChild(info);

    const acoes = document.createElement("div");
    acoes.classList.add("acoes");

    const linkGoogle = document.createElement("a");
    linkGoogle.textContent = "+ Google Agenda";
    
    const inicio = new Date(ficha.data + "T" + ficha.hora);
    const fim = new Date(inicio);
    fim.setMinutes(fim.getMinutes() + ficha.duracao);
    
    linkGoogle.href = "https://calendar.google.com/calendar/render?action=TEMPLATE" 
    + "&text=" + encodeURIComponent(ficha.filme)
    +"&dates=" + formatarParaGoogle(inicio) + "/" + formatarParaGoogle(fim)
    +"&location=" + encodeURIComponent(ficha.local)
    +"&ctz=America/Sao_Paulo";
    
    
    linkGoogle.target = "_blank";
    
    acoes.appendChild(linkGoogle);

    const botaoGasto = document.createElement("button");
    botaoGasto.textContent = "Virar gasto";
    botaoGasto.addEventListener("click", function () {
        localStorage.setItem("rascunhoGasto", JSON.stringify(ficha));
        window.location.href="gastos.html";
    });

    acoes.appendChild(botaoGasto);

    // Só dá pra escrever crítica do que já foi assistido
    if (lista === listaPassadas) {
        const botaoCritica = document.createElement("button");
        botaoCritica.textContent = "Escrever crítica";
        botaoCritica.addEventListener("click", function () {
            localStorage.setItem("rascunhoCritica", JSON.stringify(ficha));
            window.location.href = "criticas.html";
        });
        acoes.appendChild(botaoCritica);
    }

    // Editar: põe os dados no formulário pra mudar
    const botaoEditar = document.createElement("button");
    botaoEditar.type = "button";
    botaoEditar.textContent = "Editar";
    botaoEditar.addEventListener("click", function () {
        editarSessao(ficha);
    });
    acoes.appendChild(botaoEditar);

    // Excluir: vale pras próximas e pras que já passaram
    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.classList.add("excluir");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.addEventListener("click", function () {
        excluirSessao(ficha);
    });
    acoes.appendChild(botaoExcluir);

    cartao.appendChild(acoes);

    lista.appendChild(cartao);
}

// Apaga uma sessão, depois de confirmar (o mesmo jeito das Críticas)
function excluirSessao(ficha) {
    const certeza = confirm(`Excluir "${ficha.filme}" da agenda?`);
    if (!certeza) {
        return;
    }

    // Acha a posição da ficha na lista pelo id e tira só ela
    const posicao = memoria.findIndex(function (f) {
        return f.id === ficha.id;
    });
    memoria.splice(posicao, 1);
    localStorage.setItem("agenda", JSON.stringify(memoria));

    // Se estava editando justo esse, sai da edição
    if (editandoId === ficha.id) {
        sairDaEdicao();
    }

    redesenharAgenda();
}

function compararDatas(a,b) {
    const momentoA = a.data + a.hora;
    const momentoB = b.data + b.hora;
    return momentoA.localeCompare(momentoB);
}

function redesenharAgenda() {
    listaProximas.textContent = "";
    listaPassadas.textContent = "";
    memoria.sort(compararDatas);

    const agora = new Date();

    for (const ficha of memoria) {
        const inicio = new Date(ficha.data + "T" + ficha.hora);

        if (inicio >= agora) {
            desenharCartao(ficha, listaProximas);
        } else {
            desenharCartao(ficha, listaPassadas);
        }
    }

    // A primeira das próximas ganha destaque (é a próxima mesmo!)
    const primeira = listaProximas.querySelector(".evento");
    if (primeira !== null) {
        primeira.classList.add("a-proxima");
    }

    // Lista vazia: uma frase no lugar
    if (listaProximas.children.length === 0) {
        listaProximas.appendChild(fraseVazia("Nada marcado ainda. Bora escolher um filme?"));
    }
    if (listaPassadas.children.length === 0) {
        listaPassadas.appendChild(fraseVazia("Nenhuma sessão passada por aqui."));
    }

    atualizarResumo();
}

function fraseVazia(texto) {
    const item = document.createElement("li");
    item.classList.add("vazio-agenda");
    item.textContent = texto;
    return item;
}

// Os 4 cartões coloridos do topo
function atualizarResumo() {
    const agora = new Date();
    const hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
    const mesAtual = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, "0")}`;

    const proximas = memoria.filter(function (ficha) {
        return new Date(ficha.data + "T" + ficha.hora) >= agora;
    });
    const passadas = memoria.filter(function (ficha) {
        return new Date(ficha.data + "T" + ficha.hora) < agora;
    });

    // 1. A próxima sessão: daqui a quantos dias
    if (proximas.length === 0) {
        resumoQuando.textContent = "—";
        resumoFilme.textContent = "Nada marcado";
    } else {
        const proxima = proximas[0];                       // a lista já está em ordem de data
        const dia = new Date(proxima.data + "T00:00");
        const dias = Math.round((dia - hoje) / (1000 * 60 * 60 * 24));
        if (dias === 0) {
            resumoQuando.textContent = "Hoje!";
        } else if (dias === 1) {
            resumoQuando.textContent = "Amanhã";
        } else {
            resumoQuando.textContent = `Em ${dias} dias`;
        }
        resumoFilme.textContent = `${proxima.filme} · ${proxima.hora}`;
    }

    // 2. Quantas vêm por aí
    resumoProximas.textContent = proximas.length;

    // 3. Quantas sessões caem neste mês (as que já foram e as que vão)
    resumoMes.textContent = memoria.filter(function (ficha) {
        return ficha.data.startsWith(mesAtual);
    }).length;

    // 4. Quantas já passaram e ainda não têm crítica (lê o caderninho das Críticas)
    const criticas = JSON.parse(localStorage.getItem("criticas")) || [];
    const jaCriticados = criticas.map(function (critica) {
        return critica.titulo.trim().toLowerCase();
    });
    resumoCriticas.textContent = passadas.filter(function (ficha) {
        return !jaCriticados.includes(ficha.filme.trim().toLowerCase());
    }).length;
}

//Transforma uma data no formato que o Google Agenda entende: "20261121T193000"
function formatarParaGoogle(momento) {
    const ano = momento.getFullYear();
    const mes = String(momento.getMonth() + 1).padStart(2,"0");
    const dia = String(momento.getDate()).padStart(2, "0");
    const hora = String(momento.getHours()).padStart(2, "0");
    const minuto = String(momento.getMinutes()).padStart(2, "0");
    
    return `${ano}${mes}${dia}T${hora}${minuto}00`;
}


// =====================================================================
// 2. CONSTANTES E EVENTOS
// =====================================================================

const formAgenda = document.querySelector("#formAgenda");
const title = document.querySelector("#title");
const localEvento = document.querySelector("#localEvento");
const dataEvento = document.querySelector("#dataEvento");
const horaEvento = document.querySelector("#horaEvento");
const duracao = document.querySelector("#duracao");
const agendarBtn = document.querySelector("#agendarBtn");
const avisoEdicao = document.querySelector("#avisoEdicao");
const cancelarEdicao = document.querySelector("#cancelarEdicao");

// Qual evento está sendo editado agora (null = nenhum: o formulário cria um novo)
let editandoId = null;

// A memória: a lista de filmes, lida do caderninho (ou vazia na 1ª visita)
const memoria = JSON.parse(localStorage.getItem("agenda")) || [];

const listaProximas = document.querySelector("#listaProximas");
const listaPassadas = document.querySelector("#listaPassadas");

// Os números do resumo (os cartões coloridos)
const resumoQuando = document.querySelector("#resumoQuando");
const resumoFilme = document.querySelector("#resumoFilme");
const resumoProximas = document.querySelector("#resumoProximas");
const resumoMes = document.querySelector("#resumoMes");
const resumoCriticas = document.querySelector("#resumoCriticas");


// =====================================================================
// 3. AO ABRIR A PÁGINA
// =====================================================================

console.log("Olá, Assento no Corredor: Agenda");
redesenharAgenda();


// Eventos (sem parênteses: entregamos a receita, não executamos agora)
formAgenda.addEventListener("submit", agendarSessao);
cancelarEdicao.addEventListener("click", sairDaEdicao);
