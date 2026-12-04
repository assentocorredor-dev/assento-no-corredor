// =====================================================================
// LISTA DE TEMPLATES (um exemplo de cada)
// Os arquivos ficam em templates/svg, templates/png e templates/previas.
// As versões teatro/cinema e as variações de cor continuam nas pastas:
// o Estúdio vai usar elas quando você escolher teatro, cinema ou a cor.
// Pra mostrar um template aqui, acrescente uma linha na lista.
// =====================================================================

const templates = [
    { arquivo: "resenha-cinema-capa",                nome: "Capa",                                categoria: "Resenha",        formato: "Feed" },
    { arquivo: "ficha-tecnica-cinema-editavel",      nome: "Ficha técnica",                       categoria: "Resenha",        formato: "Feed" },
    { arquivo: "resenha-cinema-1",                   nome: "Página de texto",                     categoria: "Resenha",        formato: "Feed" },
    { arquivo: "topico-cinema",                      nome: "Tópico · card sobreposto",            categoria: "Resenha",        formato: "Feed" },
    { arquivo: "carrossel-cinema-1",                 nome: "Carrossel com foto · 1",              categoria: "Resenha",        formato: "Feed" },
    { arquivo: "carrossel-cinema-2",                 nome: "Carrossel com foto · 2",              categoria: "Resenha",        formato: "Feed" },
    { arquivo: "duas-criticas-cinema",               nome: "Duas críticas",                       categoria: "Resenha",        formato: "Feed" },
    { arquivo: "resenha-cinema-final",               nome: "Final · comentários",                 categoria: "Resenha",        formato: "Feed" },
    { arquivo: "resenha-teatro-final",               nome: "Final · leia no Substack",            categoria: "Resenha",        formato: "Feed" },
    { arquivo: "resenha-teatro-final-substack",      nome: "Final · link na bio",                 categoria: "Resenha",        formato: "Feed" },
    { arquivo: "story-nova-resenha-ingresso",        nome: "Nova resenha · ingresso",             categoria: "Stories",        formato: "Story" },
    { arquivo: "story-nova-resenha-fileira",         nome: "Nova resenha · fileira",              categoria: "Stories",        formato: "Story" },
    { arquivo: "story-nova-resenha-veredito",        nome: "Nova resenha · veredito",             categoria: "Stories",        formato: "Story" },
    { arquivo: "story-substack-cinema",              nome: "Resenha nova no Substack",            categoria: "Stories",        formato: "Story" },
    { arquivo: "story-texto-novo",                   nome: "Texto novo no Substack",              categoria: "Stories",        formato: "Story" },
    { arquivo: "story-enquete",                      nome: "Enquete",                             categoria: "Stories",        formato: "Story" },
    { arquivo: "story-caixinha",                     nome: "Caixinha de perguntas",               categoria: "Stories",        formato: "Story" },
    { arquivo: "story-veredito-rapido",              nome: "Veredito rápido",                     categoria: "Stories",        formato: "Story" },
    { arquivo: "story-hoje-tem",                     nome: "Hoje tem!",                           categoria: "Stories",        formato: "Story" },
    { arquivo: "story-este-ou-aquele",               nome: "Este ou aquele",                      categoria: "Stories",        formato: "Story" },
    { arquivo: "story-contagem",                     nome: "Contagem regressiva",                 categoria: "Stories",        formato: "Story" },
    { arquivo: "agenda-ingressos",                   nome: "Ingressos",                           categoria: "Agenda",         formato: "Feed" },
    { arquivo: "agenda-calendario",                  nome: "Calendário",                          categoria: "Agenda",         formato: "Feed" },
    { arquivo: "agenda-programacao",                 nome: "Programação",                         categoria: "Agenda",         formato: "Feed" },
    { arquivo: "agenda-estreia",                     nome: "Estreia",                             categoria: "Agenda",         formato: "Feed" },
    { arquivo: "top-fileira",                        nome: "Fileira",                             categoria: "Top da semana",  formato: "Feed" },
    { arquivo: "top-com-veredito",                   nome: "Com veredito",                        categoria: "Top da semana",  formato: "Feed" },
    { arquivo: "top-ingressos",                      nome: "Ingressos",                           categoria: "Top da semana",  formato: "Feed" },
    { arquivo: "veredito-noite",                     nome: "Veredito final",                      categoria: "Veredito",       formato: "Card" },
    { arquivo: "citacao-aspas",                      nome: "Aspas",                               categoria: "Citações",       formato: "Feed" },
    { arquivo: "citacao-notas",                      nome: "Notas",                               categoria: "Citações",       formato: "Feed" },
    { arquivo: "substack-chamada-foto-cinema",       nome: "Chamada · foto de fundo",             categoria: "Substack",       formato: "Feed" },
    { arquivo: "substack-chamada-tres-fotos-cinema", nome: "Chamada · três fotos",                categoria: "Substack",       formato: "Feed" },
    { arquivo: "substack-fechamento-final-cinema",   nome: "Fechamento · quer saber o final?",    categoria: "Substack",       formato: "Feed" },
    { arquivo: "substack-fechamento-nao-acabou",     nome: "Fechamento · continua no Substack",   categoria: "Substack",       formato: "Feed" },
    { arquivo: "banner-siga-no-insta",               nome: "Siga no Insta",                       categoria: "Banners",        formato: "Banner" },
    { arquivo: "banner-spoiler-noite",               nome: "Alerta de spoiler",                   categoria: "Banners",        formato: "Banner" }
];
