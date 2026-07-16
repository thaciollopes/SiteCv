// =============================================================================
//  CONTEUDO DO CV  —  edite SO este arquivo para mudar qualquer texto.
//  Nada de HTML aqui: e so preencher os campos. O site se monta sozinho.
// =============================================================================

module.exports = {
  // ---- Cabecalho / hero ----
  profile: {
    nome: 'Thacio Pedro dos Santos Lopes',
    nomeCurto: 'Thacio Lopes',
    titulo: 'Analista de Sistemas e Dados',
    disponivel: 'Disponível para novas oportunidades',
    base: 'Itapecerica da Serra - SP',
    heroResumo:
      'Sou Thacio Pedro dos Santos Lopes, profissional com experiência em sustentação de sistemas, análise de dados, integrações e investigação de incidentes. Atuei em projetos para empresas dos setores de telecomunicações, seguros, financeiro e educação, sempre com foco em estabilidade operacional, performance, disponibilidade e continuidade dos serviços. Atualmente, também estou ampliando minha atuação em Java, Spring Boot e microsserviços.',
    chips: [
      { rotulo: 'Foco', valor: 'Sustentação e Dados' },
      { rotulo: 'Atuação', valor: 'Sistemas + Integrações' },
      { rotulo: 'Base', valor: 'Itapecerica da Serra - SP' },
    ],
  },

  // ---- Contato ----
  contato: {
    email: 'thaciollopes@gmail.com',
    telefone: '+55 11 99627-5985',
    telefoneLink: '+5511996275985',
    linkedin: 'https://www.linkedin.com/in/thacio-lopes-b7b48a158/',
    linkedinLabel: '/in/thacio-lopes-b7b48a158',
    local: 'Zona Sul · Itapecerica da Serra · SP',
  },

  // ---- Cartoes de destaque (hero) ----
  stats: [
    { kicker: 'Experiência', valor: '5+ anos', copy: 'Entre e-commerce, sustentação de sistemas, dados e integrações corporativas.' },
    { kicker: 'Eficiência', valor: '+20%', copy: 'Melhoria comprovada em processamento, estabilidade operacional e eficiência em produção.' },
    { kicker: 'Stack', valor: 'SQL + APIs', copy: 'SQL avançado, Python, SAS, integrações REST/SOAP e ambientes corporativos.' },
    { kicker: 'Perfil', valor: 'Tech + Negócio', copy: 'Analítico, investigativo e orientado à continuidade e qualidade dos serviços.' },
  ],

  // ---- Faixa animada (ticker) ----
  ticker: ['Python', 'SQL', 'SAS RTDM', 'SAS ESP', 'CI360', 'SAS Viya', 'Databricks', 'AWS S3', 'PostgreSQL', 'MySQL', 'Oracle', 'APIs REST'],

  // ---- Sobre ----
  sobre: {
    titulo: 'Perfil profissional construído entre sustentação, dados e evolução técnica constante.',
    copy:
      'Tenho experiência em suporte a aplicações corporativas, análise de dados, troubleshooting de incidentes e integrações entre sistemas. Gosto de atuar onde tecnologia e operação se encontram: entendendo o problema, analisando impacto, investigando causa raiz e apoiando a continuidade do negócio com mais segurança e performance.',
    cards: [
      { titulo: 'Sustentação e monitoramento', texto: 'Sistemas críticos com foco em estabilidade, análise de falhas, correções preventivas e investigação de incidentes em produção.', tags: ['Causa raiz', 'Alta disponibilidade'] },
      { titulo: 'Dados e integrações', texto: 'SQL, Python, SAS, APIs REST/SOAP e fluxos de dados que conectam áreas, aplicações e necessidades operacionais.', tags: ['REST / SOAP', 'SQL / Python / SAS'] },
      { titulo: 'Evolução para backend moderno', texto: 'Ampliando a formação em Java, Spring Boot e microsserviços para atuar cada vez mais próximo do desenvolvimento.', tags: ['Java 11/17', 'Spring Boot'] },
    ],
  },

  // ---- PROJETOS (viram cards que abrem um modal com os detalhes) ----
  projetos: [
    {
      id: 'ranchlife',
      empresa: 'Ranch Life',
      setor: 'Automação & IA · Projeto atual',
      titulo: 'Secretária virtual com IA (n8n + BotConversa)',
      resumo: 'Automação de atendimento, captação de leads e operação de um espaço de eventos, com IA conversacional, WhatsApp e Telegram.',
      desafio:
        'Automatizar o atendimento, o follow-up de leads, o agendamento de visitas e os lembretes de um espaço de casamentos, integrando WhatsApp, Telegram e o sistema do negócio — com uma arquitetura pensada para crescer por anos.',
      atuacao: [
        'Orquestração de fluxos no n8n: um agente de IA conversacional no Telegram, com ferramentas que consultam e escrevem no sistema (visitas, financeiro, leads, contratos).',
        'Integração com o BotConversa (WhatsApp) para captação e régua de follow-up automático dos leads.',
        'Automação de agendamento de visitas, lembretes (véspera e dia) e resumos operacionais.',
        'Memória e busca em documentos (RAG) com PostgreSQL + pgvector; modelo de IA plugável (Ollama local ou nuvem).',
      ],
      tecnologias: ['n8n', 'BotConversa (WhatsApp)', 'Telegram', 'IA / RAG', 'Node.js', 'PostgreSQL'],
      resultado: 'Atendimento e follow-up automatizados, operação centralizada e menos tarefa manual — com base pronta para evoluir.',
    },
    {
      id: 'claro',
      empresa: 'Claro',
      setor: 'Telecomunicações',
      titulo: 'Recuperação de carrinho abandonado em tempo real',
      resumo: 'Fluxos de decisão em tempo real (SAS RTDM + ESP) para detectar o abandono e disparar campanhas reativas.',
      desafio:
        'Recuperar clientes que abandonavam o fluxo de compra agindo no momento certo — em tempo real, e não em lote no dia seguinte, quando o interesse já esfriou.',
      atuacao: [
        'Construção e sustentação de fluxos de decisão em tempo real no SAS RTDM.',
        'Processamento de eventos de navegação e compra via SAS ESP (Event Stream Processing) para identificar o abandono na hora em que acontece.',
        'Disparo de campanhas reativas de recuperação a partir das regras de negócio.',
        'Sustentação das regras em ambiente corporativo de alto volume e alta exigência.',
      ],
      tecnologias: ['SAS RTDM', 'SAS ESP', 'Decisão em tempo real', 'Campanhas reativas'],
      resultado: 'Campanhas de recuperação acionadas no exato momento do abandono, com regras de negócio estáveis rodando em produção de alto volume.',
    },
    {
      id: 'hdi',
      empresa: 'HDI',
      setor: 'Seguros',
      titulo: 'Migração de dados para a nuvem (AWS)',
      resumo: 'Migração de dados para ambiente AWS com foco em integridade, rastreabilidade e continuidade.',
      desafio:
        'Mover dados para a nuvem sem perder integridade e sem interromper a operação, garantindo que o ambiente ficasse pronto e confiável do outro lado.',
      atuacao: [
        'Migração de dados utilizando serviços da AWS, incluindo Amazon S3.',
        'Atenção à consistência, rastreabilidade e disponibilidade ao longo de toda a migração.',
        'Apoio à estabilidade do ambiente e à investigação de incidentes relacionados.',
      ],
      tecnologias: ['AWS', 'Amazon S3', 'Migração de dados', 'Integração'],
      resultado: 'Base de dados migrada para a nuvem de forma estável e organizada, pronta para a operação.',
    },
    {
      id: 'irb',
      empresa: 'IRB',
      setor: 'Seguros / Resseguros',
      titulo: 'API em Python para cálculos de resseguro',
      resumo: 'API em Python integrada ao SAS RTDM para automatizar os cálculos de resseguro.',
      desafio:
        'Automatizar os cálculos de resseguro e integrá-los ao motor de decisão, reduzindo trabalho manual, risco de erro e tempo de processamento.',
      atuacao: [
        'Desenvolvimento de uma API em Python dedicada aos cálculos de resseguro.',
        'Integração da API com o SAS RTDM, o motor de decisão em tempo real.',
        'Ajustes de performance nas rotinas de cálculo e no processamento dos dados.',
      ],
      tecnologias: ['Python', 'API REST', 'SAS RTDM', 'Integrações'],
      resultado: 'Cálculos de resseguro automatizados e integrados ao fluxo de decisão, com mais eficiência e confiabilidade.',
    },
    {
      id: 'kroton',
      empresa: 'Grupo Kroton',
      setor: 'Educação',
      titulo: 'Jornadas e campanhas com SAS CI360',
      resumo: 'Atuação com SAS Customer Intelligence 360 (CI360) na construção e sustentação de campanhas e jornadas de cliente.',
      desafio:
        'Apoiar campanhas e jornadas de cliente com orquestração baseada em dados, em escala e com estabilidade.',
      atuacao: [
        'Atuação com o SAS CI360 (Customer Intelligence 360) na construção e sustentação de campanhas e jornadas.',
        'Suporte, análise e visão sistêmica para manter os fluxos funcionando de forma estável.',
      ],
      tecnologias: ['SAS CI360', 'Jornadas de cliente', 'Campanhas'],
      resultado: 'Campanhas e jornadas apoiadas por dados, com sustentação estável dos fluxos.',
    },
    {
      id: 'tribanco',
      empresa: 'Tribanco',
      setor: 'Financeiro',
      titulo: 'Segmentação de clientes com a plataforma SAS',
      resumo: 'Segmentações usando SAS Enterprise Guide, SAS Viya, Management Console e Information Maps.',
      desafio:
        'Construir segmentações de clientes confiáveis para embasar ações comerciais mais direcionadas.',
      atuacao: [
        'Criação de segmentações com SAS Enterprise Guide e SAS Viya.',
        'Administração e apoio ao ambiente via SAS Management Console.',
        'Modelagem de Information Maps para dar a leitura correta dos dados de segmentação.',
      ],
      tecnologias: ['SAS Enterprise Guide', 'SAS Viya', 'SAS Management Console', 'Information Map', 'Segmentação'],
      resultado: 'Segmentações que apoiaram ações comerciais mais direcionadas no contexto financeiro.',
    },
  ],

  // ---- Experiencia ----
  experiencia: [
    {
      cargo: 'Analista de Sistemas / Engenheiro de Dados',
      empresa: 'Gmwit Consultoria / SAS · São Paulo, SP · PJ',
      periodo: '10/2021 — 04/2025',
      resumo:
        'Responsável pela sustentação, desenvolvimento e monitoramento de sistemas de decisão crítica para clientes enterprise. Atuação em análise de incidentes, ajustes corretivos e preventivos, investigação de causa raiz, integrações entre sistemas, automações com Python e SQL, documentação técnica e suporte à estabilidade de fluxos produtivos.',
      bullets: [
        'Sustentação de sistemas críticos: manutenção de fluxos de decisão em tempo real com SAS RTDM, garantindo continuidade e alta disponibilidade.',
        'Resolução de incidentes: análise de logs, troubleshooting e correções em ambientes produtivos.',
        'Otimização de performance: redução de mais de 20% no tempo de processamento de rotinas e campanhas.',
        'Integrações de sistemas: APIs REST, JSON, Python, SQL e AWS S3.',
        'Qualidade e rastreabilidade: testes integrados e documentação técnica.',
      ],
      projetosIds: ['claro', 'irb', 'hdi', 'tribanco', 'kroton'],
    },
    {
      cargo: 'Web Designer / Suporte E-commerce',
      empresa: 'Baby Zone · São Paulo, SP · CLT',
      periodo: '10/2019 — 10/2020',
      resumo:
        'Antes de migrar para uma atuação mais forte em dados e sistemas, trabalhei no setor de e-commerce com foco técnico e operacional, unindo layout, experiência do usuário, organização de pedidos e apoio ao funcionamento da loja online.',
      bullets: [
        'Gestão técnica e operacional da plataforma de e-commerce, acompanhando a disponibilidade da loja.',
        'Personalização de layout e criação de banners promocionais.',
        'Suporte no fluxo de pedidos, envios e operação diária.',
      ],
      projetosIds: [],
    },
  ],

  // ---- Competencias ----
  skills: [
    { grupo: 'Sustentação & Monitoramento', itens: ['Causa raiz', 'Troubleshooting', 'Incidentes em produção', 'Performance'] },
    { grupo: 'Banco de Dados', itens: ['Oracle', 'SQL Server', 'PostgreSQL', 'MySQL', 'SQL Avançado'] },
    { grupo: 'Linguagens & Scripting', itens: ['Python', 'SQL', 'SAS', 'JSON'] },
    { grupo: 'Java & Backend', itens: ['Java 11/17', 'Spring Boot', 'Análise de código'] },
    { grupo: 'Integrações & APIs', itens: ['REST', 'SOAP', 'Postman', 'Integrações corporativas'] },
    { grupo: 'Nuvem & Infraestrutura', itens: ['AWS S3', 'AWS Lambda', 'Azure', 'Databricks'] },
    { grupo: 'Ferramentas & Métodos', itens: ['Git', 'Jira', 'Scrum', 'Kanban'] },
    { grupo: 'SAS & Analytics', itens: ['SAS RTDM', 'SAS ESP', 'SAS Viya', 'CI360', 'SAS Guide'] },
  ],

  // ---- Formacao ----
  formacao: [
    { titulo: 'Pós-graduação em Administração de Banco de Dados', meta: 'Anhanguera Educacional · concluído em 12/2024', desc: 'Estruturação, administração, organização e visão estratégica de ambientes de banco de dados.' },
    { titulo: 'Pós-graduação em Arquitetura de Soluções', meta: 'Anhanguera Educacional · concluído em 06/2025', desc: 'Arquitetura, integração e desenho de soluções mais robustas para negócios e tecnologia.' },
    { titulo: 'Bacharelado em Design Digital', meta: 'Universidade Anhembi Morumbi · concluído em 06/2022', desc: 'Base para unir repertório visual, experiência digital, comunicação e construção de interfaces.' },
  ],
  cursos:
    'Cursando atualmente: Python (módulo 2) no Senac. Formação complementar em SAS Enterprise Solutions, Python para Data Science, SQL com Oracle, modelagem de banco de dados, Databricks, Amazon S3, Power BI, Django, Java e lógica de programação.',
  idiomas:
    'Português nativo e inglês básico avançado, com destaque para pensamento analítico, resolução de problemas, comunicação, colaboração entre áreas, organização, proatividade e comprometimento com entregas.',
};
