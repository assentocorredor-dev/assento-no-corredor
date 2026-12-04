// =====================================================================
// PAINEL DE GASTOS (a aba "Dashboard")
// Só LÊ os rolês guardados (o caderninho "roles"); quem cadastra, edita
// e remove continua sendo o script.js, na aba "Lançamentos".
// =====================================================================


// =====================================================================
// 1. FUNÇÕES
// =====================================================================

// --- Ajudantes ---

// 115.5 → "R$ 115,50"
function emReais(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// "2026-12" → "dezembro de 2026"
function nomeDoMesPorExtenso(chave) {
    const data = new Date(chave + "-01T00:00");
    return data.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
}

// "2026-12" → "dez"
function nomeCurtoDoMes(chave) {
    const data = new Date(chave + "-01T00:00");
    return data.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
}

// Anda N meses pra frente (ou pra trás, com N negativo): "2026-01", -1 → "2025-12"
function somarMeses(chave, quantos) {
    const ano = Number(chave.slice(0, 4));
    const mes = Number(chave.slice(5, 7)) - 1 + quantos;    // meses de 0 a 11
    const data = new Date(ano, mes, 1);
    return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, "0")}`;
}

function mesDeHoje() {
    const hoje = new Date();
    return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}`;
}

// Os rolês de um mês: a data "2026-12-05" começa com "2026-12"
function rolesDoMes(chave) {
    return lerRoles().filter(function (role) {
        return role.data.startsWith(chave);
    });
}

// Lê os rolês de novo toda vez (a outra aba pode ter mudado alguma coisa)
function lerRoles() {
    return JSON.parse(localStorage.getItem("roles")) || [];
}

function lerMesesFechados() {
    return JSON.parse(localStorage.getItem("mesesFechados")) || {};
}

// O resumo de um mês: total, sessões, média e quanto foi pra cada tipo de gasto
function resumirMes(chave) {
    const roles = rolesDoMes(chave);
    const resumo = { total: 0, sessoes: roles.length, media: 0, ingresso: 0, estacionamento: 0, extras: 0 };
    for (const role of roles) {
        resumo.total += role.gasto;
        resumo.ingresso += role.ingresso;
        resumo.estacionamento += role.estacionamento;
        resumo.extras += role.extras;
    }
    if (resumo.sessoes > 0) {
        resumo.media = resumo.total / resumo.sessoes;
    }
    return resumo;
}

// Cria um elemento SVG (o "document.createElement" dos desenhos)
function criarSvg(tipo, atributos) {
    const elemento = document.createElementNS("http://www.w3.org/2000/svg", tipo);
    for (const nome in atributos) {
        elemento.setAttribute(nome, atributos[nome]);
    }
    return elemento;
}

// Arredonda o topo do eixo pra um número "redondo": 358 → 400, 1230 → 1500
function topoRedondo(valor) {
    if (valor <= 0) {
        return 100;
    }
    const passo = 10 ** Math.floor(Math.log10(valor));       // 358 → 100
    return Math.ceil(valor / (passo / 2)) * (passo / 2);     // de meio em meio passo
}

// A largura real do lugar onde o gráfico vai: o desenho usa o mesmo tamanho
// da tela, assim as letras ficam sempre do tamanho certo (nem gigantes, nem miúdas)
function larguraDe(caixa, minimo) {
    return Math.max(minimo, Math.floor(caixa.clientWidth));
}

// Uma barra com só as pontas de cima arredondadas (4 px), presa na base
function caminhoBarraEmPe(x, y, largura, altura) {
    const r = Math.min(4, largura / 2, altura);
    return `M${x},${y + altura} L${x},${y + r} Q${x},${y} ${x + r},${y} ` +
           `L${x + largura - r},${y} Q${x + largura},${y} ${x + largura},${y + r} ` +
           `L${x + largura},${y + altura} Z`;
}

// Uma barra deitada com só a ponta da direita arredondada
function caminhoBarraDeitada(x, y, largura, altura) {
    const r = Math.min(4, altura / 2, largura);
    return `M${x},${y} L${x + largura - r},${y} Q${x + largura},${y} ${x + largura},${y + r} ` +
           `L${x + largura},${y + altura - r} Q${x + largura},${y + altura} ${x + largura - r},${y + altura} ` +
           `L${x},${y + altura} Z`;
}

// --- A caixinha de dica (tooltip) ---

// Liga a dica a um pedaço do gráfico: ao passar o mouse, mostra o texto perto dele
function ligarDica(elemento, texto) {
    elemento.addEventListener("pointermove", function (evento) {
        dica.textContent = texto;
        dica.hidden = false;
        dica.style.left = evento.clientX + 14 + "px";
        dica.style.top = evento.clientY + 14 + "px";
    });
    elemento.addEventListener("pointerleave", function () {
        dica.hidden = true;
    });
}

// --- Abas ---

function mostrarAba(idAba) {
    for (const botao of botoesAba) {
        botao.classList.toggle("ativa", botao.dataset.aba === idAba);
    }
    abaDashboard.hidden = idAba !== "abaDashboard";
    abaLancamentos.hidden = idAba !== "abaLancamentos";

    // Voltou pro painel: desenha de novo (pode ter gasto novo)
    if (idAba === "abaDashboard") {
        desenharPainel();
    }
}

// --- O painel ---

function desenharPainel() {
    desenharBarraDoMes();
    desenharKpis();
    desenharGraficoMeses();
    desenharGraficoTipos();
    desenharGraficoLocais();
    desenharMesesFechados();
}

// O nome do mês, se ele está fechado e o botão de fechar/reabrir
function desenharBarraDoMes() {
    nomeDoMes.textContent = nomeDoMesPorExtenso(mesEscolhido);

    const fechados = lerMesesFechados();
    const retrato = fechados[mesEscolhido];

    if (retrato === undefined) {
        situacaoMes.textContent = "Mês aberto";
        situacaoMes.classList.remove("fechado");
        botaoFecharMes.textContent = "Fechar o mês";
        avisoMes.hidden = true;
        return;
    }

    const quando = new Date(retrato.fechadoEm).toLocaleDateString("pt-BR");
    situacaoMes.textContent = `✓ Fechado em ${quando}`;
    situacaoMes.classList.add("fechado");
    botaoFecharMes.textContent = "Reabrir";

    // Se algum gasto mudou depois de fechar, avisa (o retrato não muda sozinho)
    const agora = resumirMes(mesEscolhido);
    if (Math.abs(agora.total - retrato.total) > 0.005 || agora.sessoes !== retrato.sessoes) {
        avisoMes.textContent = `Atenção: os gastos deste mês mudaram depois que você fechou ` +
            `(no retrato: ${emReais(retrato.total)}; agora: ${emReais(agora.total)}). ` +
            `Reabra e feche de novo pra atualizar.`;
        avisoMes.hidden = false;
    } else {
        avisoMes.hidden = true;
    }
}

function desenharKpis() {
    const resumo = resumirMes(mesEscolhido);
    const anterior = resumirMes(somarMeses(mesEscolhido, -1));

    kpiTotal.textContent = emReais(resumo.total);
    kpiSessoes.textContent = resumo.sessoes;
    kpiMedia.textContent = emReais(resumo.media);

    // Comparação com o mês anterior (só se o anterior teve gasto)
    if (anterior.total === 0) {
        kpiComparacao.textContent = "Sem gastos no mês anterior pra comparar";
        kpiComparacao.className = "";
    } else {
        const diferenca = (resumo.total - anterior.total) / anterior.total * 100;
        const seta = diferenca > 0 ? "▲" : (diferenca < 0 ? "▼" : "=");
        kpiComparacao.textContent = `${seta} ${Math.abs(diferenca).toFixed(0)}% em relação a ${nomeCurtoDoMes(somarMeses(mesEscolhido, -1))}`;
        // Gastar menos é bom: ▼ fica "verde", ▲ fica "alerta"
        kpiComparacao.className = diferenca > 0 ? "subiu" : "desceu";
    }

    // O rolê mais caro do mês
    const roles = rolesDoMes(mesEscolhido);
    if (roles.length === 0) {
        kpiMaisCaro.textContent = "—";
        kpiMaisCaroNome.textContent = "";
    } else {
        const maisCaro = roles.reduce(function (maior, role) {
            return role.gasto > maior.gasto ? role : maior;
        });
        kpiMaisCaro.textContent = emReais(maisCaro.gasto);
        kpiMaisCaroNome.textContent = maisCaro.filme;
    }
}

// Gráfico 1: barras em pé, uma por mês (os 6 meses até o escolhido)
function desenharGraficoMeses() {
    const largura = larguraDe(graficoMeses, 320);
    const altura = 260;
    const margem = { cima: 24, baixo: 30, esquerda: 56, direita: 8 };

    const meses = [];
    for (let i = 5; i >= 0; i--) {
        const chave = somarMeses(mesEscolhido, -i);
        meses.push({ chave: chave, total: resumirMes(chave).total });
    }
    const maior = topoRedondo(Math.max(...meses.map(function (m) { return m.total; })));

    const svg = criarSvg("svg", { viewBox: `0 0 ${largura} ${altura}`, role: "img",
        "aria-label": "Gasto total de cada um dos últimos 6 meses" });
    const areaAltura = altura - margem.cima - margem.baixo;
    const areaLargura = largura - margem.esquerda - margem.direita;

    // Linhas de grade bem fraquinhas: 0, metade e o máximo
    for (const fracao of [0, 0.5, 1]) {
        const y = margem.cima + areaAltura * (1 - fracao);
        svg.appendChild(criarSvg("line", { x1: margem.esquerda, x2: largura - margem.direita, y1: y, y2: y, class: "grade" }));
        const rotulo = criarSvg("text", { x: margem.esquerda - 8, y: y + 4, class: "eixo", "text-anchor": "end" });
        rotulo.textContent = emReais(maior * fracao).replace(",00", "");
        svg.appendChild(rotulo);
    }

    const espaco = areaLargura / meses.length;
    const larguraBarra = Math.min(48, espaco * 0.5);

    meses.forEach(function (mes, i) {
        const x = margem.esquerda + espaco * i + (espaco - larguraBarra) / 2;
        const alturaBarra = mes.total / maior * areaAltura;
        const y = margem.cima + areaAltura - alturaBarra;
        const escolhido = mes.chave === mesEscolhido;

        if (mes.total > 0) {
            svg.appendChild(criarSvg("path", {
                d: caminhoBarraEmPe(x, y, larguraBarra, alturaBarra),
                class: escolhido ? "barra-mes-escolhido" : "barra-mes-outro"
            }));
        }

        // O valor escrito só em cima do mês escolhido (os outros aparecem na dica)
        if (escolhido && mes.total > 0) {
            const valor = criarSvg("text", { x: x + larguraBarra / 2, y: y - 8, class: "valor", "text-anchor": "middle" });
            valor.textContent = emReais(mes.total);
            svg.appendChild(valor);
        }

        const nome = criarSvg("text", { x: x + larguraBarra / 2, y: altura - 8,
            class: escolhido ? "eixo eixo-escolhido" : "eixo", "text-anchor": "middle" });
        nome.textContent = nomeCurtoDoMes(mes.chave);
        svg.appendChild(nome);

        // Uma área invisível maior que a barra: mais fácil de passar o mouse (e clicar)
        const alvo = criarSvg("rect", { x: margem.esquerda + espaco * i, y: margem.cima,
            width: espaco, height: areaAltura + margem.baixo, fill: "transparent", class: "alvo" });
        ligarDica(alvo, `${nomeDoMesPorExtenso(mes.chave)}: ${emReais(mes.total)}`);
        alvo.addEventListener("click", function () {
            mesEscolhido = mes.chave;          // clicar numa barra abre aquele mês
            desenharPainel();
        });
        svg.appendChild(alvo);
    });

    graficoMeses.replaceChildren(svg);
}

// Gráfico 2: uma barra deitada dividida em ingresso / estacionamento / extras
function desenharGraficoTipos() {
    const resumo = resumirMes(mesEscolhido);
    graficoTipos.replaceChildren();

    if (resumo.total === 0) {
        graficoTipos.appendChild(mensagemVazia());
        return;
    }

    const tipos = [
        { nome: "Ingresso",       valor: resumo.ingresso,       classe: "tipo-ingresso" },
        { nome: "Estacionamento", valor: resumo.estacionamento, classe: "tipo-estacionamento" },
        { nome: "Extras",         valor: resumo.extras,         classe: "tipo-extras" }
    ];

    const largura = larguraDe(graficoTipos, 240);
    const altura = 28;
    const svg = criarSvg("svg", { viewBox: `0 0 ${largura} ${altura}`, role: "img",
        "aria-label": "Divisão do gasto do mês entre ingresso, estacionamento e extras" });

    // Cada pedaço tem a largura proporcional ao valor, com 2 px de folga entre eles
    const presentes = tipos.filter(function (t) { return t.valor > 0; });
    const folga = 2 * (presentes.length - 1);
    let x = 0;
    presentes.forEach(function (tipo, i) {
        const pedaco = tipo.valor / resumo.total * (largura - folga);
        const ultimo = i === presentes.length - 1;
        const forma = ultimo
            ? criarSvg("path", { d: caminhoBarraDeitada(x, 0, pedaco, altura), class: tipo.classe })
            : criarSvg("rect", { x: x, y: 0, width: pedaco, height: altura, class: tipo.classe });
        const porcento = Math.round(tipo.valor / resumo.total * 100);
        ligarDica(forma, `${tipo.nome}: ${emReais(tipo.valor)} (${porcento}%)`);
        svg.appendChild(forma);
        x = x + pedaco + 2;
    });
    graficoTipos.appendChild(svg);

    // A legenda, com o valor e a porcentagem de cada um
    const legenda = document.createElement("ul");
    legenda.classList.add("legenda-tipos");
    for (const tipo of tipos) {
        const item = document.createElement("li");
        const bolinha = document.createElement("span");
        bolinha.classList.add("amostra-tipo", tipo.classe);
        item.appendChild(bolinha);

        const nome = document.createElement("span");
        nome.textContent = tipo.nome;
        item.appendChild(nome);

        const valor = document.createElement("strong");
        const porcento = Math.round(tipo.valor / resumo.total * 100);
        valor.textContent = `${emReais(tipo.valor)} · ${porcento}%`;
        item.appendChild(valor);

        legenda.appendChild(item);
    }
    graficoTipos.appendChild(legenda);
}

// Gráfico 3: barras deitadas, uma por local, do que mais gastou pro que menos gastou
function desenharGraficoLocais() {
    const roles = rolesDoMes(mesEscolhido);
    graficoLocais.replaceChildren();

    if (roles.length === 0) {
        graficoLocais.appendChild(mensagemVazia());
        return;
    }

    // Soma por local (sem diferenciar maiúsculas e espaços sobrando)
    const porLocal = {};
    for (const role of roles) {
        const nome = role.local.trim() || "Sem local";
        const chave = nome.toLowerCase();
        if (porLocal[chave] === undefined) {
            porLocal[chave] = { nome: nome, total: 0, sessoes: 0 };
        }
        porLocal[chave].total += role.gasto;
        porLocal[chave].sessoes += 1;
    }
    let locais = Object.values(porLocal).sort(function (a, b) { return b.total - a.total; });

    // Mais de 6 locais: os menores viram "Outros"
    if (locais.length > 6) {
        const outros = locais.slice(5).reduce(function (soma, l) {
            return { nome: "Outros", total: soma.total + l.total, sessoes: soma.sessoes + l.sessoes };
        }, { nome: "Outros", total: 0, sessoes: 0 });
        locais = locais.slice(0, 5).concat([outros]);
    }

    const maior = locais[0].total;
    const largura = larguraDe(graficoLocais, 240);
    const alturaLinha = 40;
    const svg = criarSvg("svg", { viewBox: `0 0 ${largura} ${locais.length * alturaLinha}`, role: "img",
        "aria-label": "Gasto do mês por local" });

    locais.forEach(function (local, i) {
        const y = i * alturaLinha;
        const nome = criarSvg("text", { x: 0, y: y + 13, class: "eixo-local" });
        nome.textContent = local.nome;
        svg.appendChild(nome);

        const valor = criarSvg("text", { x: largura, y: y + 13, class: "valor", "text-anchor": "end" });
        valor.textContent = emReais(local.total);
        svg.appendChild(valor);

        const comprimento = Math.max(4, local.total / maior * largura);
        const barra = criarSvg("path", { d: caminhoBarraDeitada(0, y + 20, comprimento, 10), class: "barra-local" });
        svg.appendChild(barra);

        const alvo = criarSvg("rect", { x: 0, y: y, width: largura, height: alturaLinha, fill: "transparent" });
        const vezes = local.sessoes === 1 ? "1 sessão" : `${local.sessoes} sessões`;
        ligarDica(alvo, `${local.nome}: ${emReais(local.total)} em ${vezes}`);
        svg.appendChild(alvo);
    });
    graficoLocais.appendChild(svg);
}

// A tabela dos meses fechados (o mais recente em cima)
function desenharMesesFechados() {
    const fechados = lerMesesFechados();
    const chaves = Object.keys(fechados).sort().reverse();
    listaMesesFechados.replaceChildren();

    if (chaves.length === 0) {
        const vazio = document.createElement("p");
        vazio.classList.add("vazio-grafico");
        vazio.textContent = "Nenhum mês fechado ainda. Quando um mês acabar, clique em \"Fechar o mês\" pra guardar o retrato dele aqui.";
        listaMesesFechados.appendChild(vazio);
        return;
    }

    const tabela = document.createElement("table");
    tabela.classList.add("tabela-meses");
    tabela.innerHTML = `<thead><tr><th>Mês</th><th>Sessões</th><th>Total</th><th>Média por sessão</th><th>Comparado ao anterior</th></tr></thead>`;
    const corpo = document.createElement("tbody");

    for (const chave of chaves) {
        const retrato = fechados[chave];
        const linha = document.createElement("tr");

        // Compara com o mês anterior, se ele também foi fechado
        const anterior = fechados[somarMeses(chave, -1)];
        let comparacao = "—";
        if (anterior !== undefined && anterior.total > 0) {
            const diferenca = (retrato.total - anterior.total) / anterior.total * 100;
            const seta = diferenca > 0 ? "▲" : (diferenca < 0 ? "▼" : "=");
            comparacao = `${seta} ${Math.abs(diferenca).toFixed(0)}%`;
        }

        for (const texto of [nomeDoMesPorExtenso(chave), retrato.sessoes, emReais(retrato.total), emReais(retrato.media), comparacao]) {
            const celula = document.createElement("td");
            celula.textContent = texto;
            linha.appendChild(celula);
        }
        // Clicar na linha abre aquele mês no painel
        linha.addEventListener("click", function () {
            mesEscolhido = chave;
            desenharPainel();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
        corpo.appendChild(linha);
    }
    tabela.appendChild(corpo);
    listaMesesFechados.appendChild(tabela);
}

function mensagemVazia() {
    const vazio = document.createElement("p");
    vazio.classList.add("vazio-grafico");
    vazio.textContent = "Nenhum gasto neste mês.";
    return vazio;
}

// Fecha o mês (guarda um retrato do resumo) ou reabre (apaga o retrato)
function fecharOuReabrirMes() {
    const fechados = lerMesesFechados();

    if (fechados[mesEscolhido] !== undefined) {
        const certeza = confirm(`Reabrir ${nomeDoMesPorExtenso(mesEscolhido)}? O retrato guardado será apagado.`);
        if (!certeza) {
            return;
        }
        delete fechados[mesEscolhido];
    } else {
        // Fechar um mês que ainda não acabou: pergunta antes
        if (mesEscolhido >= mesDeHoje()) {
            const certeza = confirm(`${nomeDoMesPorExtenso(mesEscolhido)} ainda não acabou. Fechar mesmo assim?`);
            if (!certeza) {
                return;
            }
        }
        const retrato = resumirMes(mesEscolhido);
        retrato.fechadoEm = new Date().toISOString();
        fechados[mesEscolhido] = retrato;
    }

    localStorage.setItem("mesesFechados", JSON.stringify(fechados));
    desenharPainel();
}


// =====================================================================
// 2. CONSTANTES E EVENTOS
// =====================================================================

const botoesAba = document.querySelectorAll(".aba-gastos");
const abaDashboard = document.querySelector("#abaDashboard");
const abaLancamentos = document.querySelector("#abaLancamentos");

const nomeDoMes = document.querySelector("#nomeDoMes");
const situacaoMes = document.querySelector("#situacaoMes");
const avisoMes = document.querySelector("#avisoMes");
const botaoFecharMes = document.querySelector("#fecharMes");
const kpiTotal = document.querySelector("#kpiTotal");
const kpiComparacao = document.querySelector("#kpiComparacao");
const kpiSessoes = document.querySelector("#kpiSessoes");
const kpiMedia = document.querySelector("#kpiMedia");
const kpiMaisCaro = document.querySelector("#kpiMaisCaro");
const kpiMaisCaroNome = document.querySelector("#kpiMaisCaroNome");
const graficoMeses = document.querySelector("#graficoMeses");
const graficoTipos = document.querySelector("#graficoTipos");
const graficoLocais = document.querySelector("#graficoLocais");
const listaMesesFechados = document.querySelector("#listaMesesFechados");
const dica = document.querySelector("#dica");

// O mês que o painel está mostrando (começa no mês de hoje)
let mesEscolhido = mesDeHoje();

for (const botao of botoesAba) {
    botao.addEventListener("click", function () {
        mostrarAba(botao.dataset.aba);
    });
}
document.querySelector("#mesAnterior").addEventListener("click", function () {
    mesEscolhido = somarMeses(mesEscolhido, -1);
    desenharPainel();
});
document.querySelector("#mesSeguinte").addEventListener("click", function () {
    mesEscolhido = somarMeses(mesEscolhido, 1);
    desenharPainel();
});
botaoFecharMes.addEventListener("click", fecharOuReabrirMes);

// A janela mudou de tamanho: redesenha os gráficos na largura nova
window.addEventListener("resize", function () {
    if (!abaDashboard.hidden) {
        desenharGraficoMeses();
        desenharGraficoTipos();
        desenharGraficoLocais();
    }
});


// =====================================================================
// 3. AO ABRIR A PÁGINA
// =====================================================================

// Veio da Agenda ("Virar gasto") ou do atalho "Novo gasto" do Início?
// Então abre direto em Lançamentos, com o formulário.
const veioPraLancar = localStorage.getItem("rascunhoGasto") !== null || location.hash === "#formRole";
mostrarAba(veioPraLancar ? "abaLancamentos" : "abaDashboard");
