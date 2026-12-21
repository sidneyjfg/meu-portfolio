export type ProjectStatus = "Produto no ar" | "Uso próprio" | "Produto próprio" | "Ferramenta no ar" | "Case técnico" | "Open source";

export type Project = {
  title: string;
  status: ProjectStatus;
  summary: string;
  technicalFocus: string[];
  stack: string[];
  github?: string;
  demo?: string;
  docs?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Rumo",
    status: "Produto no ar",
    summary:
      "SaaS de monitoramento transparente de equipes: tempo ativo, pausas, aplicativos e reuniões, com ciência assinada por cada colaborador (LGPD).",
    technicalFocus: [
      "Backend FastAPI com painel web e agente para Windows e Linux",
      "API REST e webhooks documentados publicamente",
      "Planos, faturas e integração de cobrança com Mercado Pago (Pix e boleto)",
      "Testes de regras de negócio e de interface",
    ],
    stack: ["Python", "FastAPI", "SQLite", "JavaScript", "Webhooks"],
    demo: "https://rumo.shardweb.app",
    docs: "https://rumo.mintlify.app",
  },
  {
    title: "Sobra",
    status: "Uso próprio",
    summary:
      "Controle de gastos para casal: API e app Android que leem notificações de compra e mostram quanto está livre no mês.",
    technicalFocus: [
      "Clean Architecture por funcionalidade, com motor de cálculo coberto por testes",
      "Login Google, JWT com refresh rotativo e dados sensíveis cifrados",
      "Sincronização offline idempotente e servidor MCP para uso com assistentes de IA",
    ],
    stack: ["TypeScript", "Fastify", "PostgreSQL", "Zod", "Vitest", "Kotlin"],
    github: "https://github.com/sidneyjfg/sobra",
  },
  {
    title: "Pulso ERP",
    status: "Produto próprio",
    summary:
      "ERP SaaS multiempresa e multiloja para pequenos negócios: vendas, estoque, compras e integração com iFood.",
    technicalFocus: [
      "Monorepo com web (Next.js), API (Fastify) e worker de filas",
      "Estoque por movimentações, RBAC granular e auditoria",
      "Testes de segurança, integração e concorrência de estoque",
    ],
    stack: ["Next.js", "React", "TypeScript", "Fastify", "Redis", "BullMQ", "Docker"],
    github: "https://github.com/sidneyjfg/pulso",
  },
  {
    title: "Hubly",
    status: "Produto próprio",
    summary:
      "SaaS de agendamento, gestão e presença digital para clínicas, barbearias e salões.",
    technicalFocus: [
      "Agenda, clientes, profissionais, planos e operação diária",
      "Autenticação, perfis de acesso e lembretes",
      "Módulo de chamados para o suporte do produto",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "MySQL", "Docker"],
    github: "https://github.com/sidneyjfg/hubly",
  },
  {
    title: "API iFood ↔ ERP",
    status: "Case técnico",
    summary:
      "Integração backend para processar pedidos, webhooks e sincronização de estoque entre iFood e ERP em contexto multiloja.",
    technicalFocus: [
      "API REST com Node.js, TypeScript e Express",
      "Idempotência por loja para evitar duplicidade",
      "Logs e reconciliação de eventos",
    ],
    stack: ["Node.js", "TypeScript", "Express.js", "Sequelize", "MySQL", "Docker"],
    github: "https://github.com/sidneyjfg/apiIfood",
  },
  {
    title: "Comparador de anexos RICMS",
    status: "Ferramenta no ar",
    summary:
      "Automatiza a conferência entre duas versões de um anexo fiscal em PDF, apontando itens adicionados, removidos e campos alterados.",
    technicalFocus: [
      "Extração e estruturação de dados de PDF",
      "Comparação por CEST, NBM/SH, descrição e MVA",
      "Processamento no navegador, sem enviar arquivos a servidor",
    ],
    stack: ["TypeScript", "Vite", "PDF.js"],
    github: "https://github.com/sidneyjfg/compara",
    demo: "https://sidneyjfg.github.io/compara/",
  },
  {
    title: "Sopro",
    status: "Open source",
    summary:
      "Leva o som do PC ao fone de outro computador e usa o celular Android como microfone, pelo Wi-Fi.",
    technicalFocus: [
      "Protocolo próprio sobre UDP com buffer de jitter",
      "Áudio cifrado com ChaCha20-Poly1305",
      "Núcleo em Rust compartilhado com o app Android via JNI",
    ],
    stack: ["Rust", "Kotlin", "Android", "Linux"],
    github: "https://github.com/sidneyjfg/sopro",
  },
  {
    title: "Oink — port para Linux",
    status: "Open source",
    summary:
      "Contribuição em um fork do Oink (de Hachiwii), app que compartilha teclado e mouse entre computadores: adicionei o suporte a Linux.",
    technicalFocus: [
      "Injeção de teclado e mouse em X11",
      "Área de transferência entre sistemas, com texto e imagens",
      "Instaladores e release automatizada para Linux",
    ],
    stack: ["Rust", "Linux", "GitHub Actions"],
    github: "https://github.com/sidneyjfg/oink",
  },
];
