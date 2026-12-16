/**
 * Dados do portfólio de Marcos Gabriel Pires (@shoowt).
 * Edite este arquivo para atualizar bio, projetos, habilidades, formação ou links de contato.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Marcos Gabriel Pires",
    shortName: "Marcos Pires",
    handle: "shoowt",
    role: "Desenvolvedor Full-Stack, Back-End & Segurança Cibernética",
    location: "Rio de Janeiro, Brasil",
    availability: "Disponível para projetos e oportunidades",
    avatarUrl: "https://avatars.githubusercontent.com/u/201294963?v=4",
    bio: "Estudante de Engenharia de Software (Univassouras) e Análise e Desenvolvimento de Sistemas (UNINTER). Construo sistemas web completos, APIs robustas, aplicativos e ferramentas de linha de comando com foco em segurança, performance e boa engenharia.",
    aboutParagraphs: [
      "Minha base está no desenvolvimento back-end e full-stack — transitando entre TypeScript, React/Next.js, Node.js, Python, Java e PostgreSQL — sempre com atenção à arquitetura, segurança de dados e experiência de uso.",
      "Além do desenvolvimento de produtos como SaaS multitenant e aplicações em tempo real, dedico tempo prático a Segurança Cibernética, criptografia aplicada, diagnóstico de redes e automação em ambientes Linux."
    ],
    stats: [
      { value: "7+", label: "Projetos públicos" },
      { value: "2", label: "Graduações em TI" },
      { value: "Full-Stack", label: "& Cybersecurity" }
    ],
    links: {
      github: "https://github.com/shoowt",
      linkedin: "https://www.linkedin.com/in/marcosspires/",
      email: "marcosgspires04@gmail.com",
      whatsapp: "https://wa.me/5521995240360"
    }
  },

  categories: [
    { id: "all", label: "Todos" },
    { id: "fullstack", label: "Full-Stack & SaaS" },
    { id: "security", label: "Segurança & Redes" },
    { id: "tools", label: "Mobile & Ferramentas" },
    { id: "frontend", label: "Front-End" }
  ],

  projects: [
    {
      id: "clinica-saas",
      repoName: "clinica-saas",
      title: "ClinicaSaaS",
      subtitle: "Plataforma SaaS Multitenant para Clínicas de Saúde",
      category: "fullstack",
      categoryLabel: "Full-Stack & SaaS",
      featured: true,
      year: "2026",
      accent: "#38bdf8",
      visualTag: "NEXT.JS 15 • SUPABASE RLS • ASAAS",
      summary:
        "Arquitetura SaaS multitenant pronta para produção com isolamento por clínica via Row-Level Security (RLS), onboarding self-service com trial de 14 dias, prontuários por especialidade e cobrança recorrente automatizada.",
      highlights: [
        "Schema PostgreSQL multitenant com chaves compostas, RLS nativo, triggers e pg_cron para expiração de trials",
        "Máquina de estados idempotente de assinaturas integrada aos webhooks da API Asaas v3",
        "Controle de acesso baseado em papéis (RBAC), painel da clínica (agenda, pacientes, financeiro) e painel Super Admin"
      ],
      tech: ["TypeScript", "Next.js 15", "Supabase", "PostgreSQL / RLS", "Asaas Webhooks"],
      repoUrl: "https://github.com/shoowt/clinica-saas",
      liveUrl: ""
    },
    {
      id: "enigma-m3-simulador",
      repoName: "enigma-m3-simulador",
      title: "Enigma M3 × AES-256-GCM",
      subtitle: "Simulador Criptográfico & Transmissão via QR Code",
      category: "security",
      categoryLabel: "Segurança & Criptografia",
      featured: true,
      year: "2026",
      accent: "#10b981",
      visualTag: "HACKATHON 2026 • WEB CRYPTO • QR",
      summary:
        "Protótipo educacional desenvolvido para o Hackathon 2026 da Universidade de Vassouras (Campus Maricá) comparando a cifra histórica Enigma M3 com criptografia autenticada moderna AES-256-GCM.",
      highlights: [
        "Simulação visual fiel da máquina Enigma M3 com folha de chaves diária e configuração de rotores",
        "Comparativo funcional lado a lado com AES-256-GCM executando via Web Crypto API nativa no navegador",
        "Troca de pacotes cifrados entre dois aparelhos com leitura de QR Code pela câmera ou importação .enigma"
      ],
      tech: ["TypeScript", "Vite", "Web Crypto API", "AES-256-GCM", "QR Code"],
      repoUrl: "https://github.com/shoowt/enigma-m3-simulador",
      liveUrl: ""
    },
    {
      id: "snapload",
      repoName: "snapload",
      title: "SnapLoad",
      subtitle: "Downloader Multiplataforma — PWA & App Android Nativo",
      category: "tools",
      categoryLabel: "Mobile & Ferramentas",
      featured: false,
      year: "2026",
      accent: "#22d3ee",
      visualTag: "PYTHON • KOTLIN • ANDROID",
      summary:
        "Aplicação mobile-first para baixar vídeos públicos de TikTok, Instagram Reels, YouTube Shorts, X e Facebook sem marca d'água — disponível tanto como Web App/PWA quanto como app Android nativo autônomo.",
      highlights: [
        "App Android nativo em Kotlin executando yt-dlp e FFmpeg localmente no dispositivo sem depender de servidor",
        "Interface mobile-first com foco em ergonomia (thumb-zone), detecção automática da rede social e botão Colar em 1 toque",
        "Seleção de resolução (HD/1080p) e extração dedicada de áudio em MP3"
      ],
      tech: ["Python", "Kotlin", "Android", "JavaScript", "Docker"],
      repoUrl: "https://github.com/shoowt/snapload",
      liveUrl: "https://snapload-web.onrender.com"
    },
    {
      id: "netwatch",
      repoName: "NetWatch",
      title: "NetWatch",
      subtitle: "Toolkit CLI de Diagnóstico e Monitoramento de Redes",
      category: "security",
      categoryLabel: "Segurança & Redes",
      featured: false,
      year: "2026",
      accent: "#10b981",
      visualTag: "PYTHON CLI • NETWORKING",
      summary:
        "Ferramenta moderna em linha de comando (CLI) em Python para diagnóstico de redes e auditoria rápida em terminais Linux e Windows.",
      highlights: [
        "Port scanner integrado, análise de latência (ping), traceroute e consultas DNS",
        "Teste de velocidade de internet e exibição de IP local, IP público e geolocalização",
        "Monitoramento de recursos de hardware e interface de terminal limpa em tempo real"
      ],
      tech: ["Python", "CLI", "Redes", "Cybersecurity", "Linux / Windows"],
      repoUrl: "https://github.com/shoowt/NetWatch",
      liveUrl: ""
    },
    {
      id: "braslibras",
      repoName: "BRASLIBRAS",
      title: "BRASLIBRAS",
      subtitle: "Interface Web de Tradução Bidirecional em Libras",
      category: "frontend",
      categoryLabel: "Front-End & Acessibilidade",
      featured: false,
      year: "2026",
      accent: "#60a5fa",
      visualTag: "REACT 19 • TAILWIND V4 • ACESSIBILIDADE",
      summary:
        "Aplicação web voltada à acessibilidade comunicacional com alternância entre modos Câmera → Texto e Texto → Libras, histórico retrátil e painel de confiança.",
      highlights: [
        "Alternância fluida entre tradução por vídeo (Câmera → Texto) e tradução textual (Texto → Libras)",
        "Sidebar retrátil com histórico de traduções, fluxo de autenticação e feedback visual",
        "Construído com React 19, TypeScript, Vite e Tailwind CSS v4"
      ],
      tech: ["TypeScript", "React 19", "Tailwind CSS", "Vite"],
      repoUrl: "https://github.com/shoowt/BRASLIBRAS",
      liveUrl: "https://braslibras.vercel.app"
    },
    {
      id: "sem-nocao",
      repoName: "sem-nocao",
      title: "Sem Noção",
      subtitle: "Jogo Multiplayer de Cartas em Tempo Real (Zero Deps)",
      category: "fullstack",
      categoryLabel: "Full-Stack & Tempo Real",
      featured: false,
      year: "2026",
      accent: "#f59e0b",
      visualTag: "NODE.JS PURO • SSE TEMPO REAL",
      summary:
        "Jogo de cartas online de completar frases para 2 a 6 jogadores com mais de 700 cartas, desenvolvido em Node.js puro sem nenhuma dependência externa.",
      highlights: [
        "Sincronização em tempo real via Server-Sent Events (SSE) com reconexão automática",
        "Servidor HTTP nativo do Node.js sem npm install — roda em rede Wi-Fi local ou nuvem",
        "Sistema completo de lobby, juiz rotativo, carta do monte, reações com emoji e revanche em 1 clique"
      ],
      tech: ["Node.js", "JavaScript", "SSE (Tempo Real)", "HTML5 / CSS3"],
      repoUrl: "https://github.com/shoowt/sem-nocao",
      liveUrl: ""
    },
    {
      id: "gerador-qrcode-pix",
      repoName: "gerador-qrcode-pix",
      title: "ApexQR — QR Code & PIX",
      subtitle: "Gerador de Payload EMV Pix Oficial e QR Estilizado",
      category: "tools",
      categoryLabel: "Web & Produtividade",
      featured: false,
      year: "2026",
      accent: "#34d399",
      visualTag: "EMV PIX • CRC16/CCITT • SVG/PNG",
      summary:
        "Ferramenta web para gerar códigos Pix estáticos compatíveis com qualquer banco brasileiro (padrão EMV do Banco Central) e QR Codes altamente personalizáveis.",
      highlights: [
        "Geração nativa do payload EMV Pix Copia e Cola com cálculo de checksum CRC16/CCITT em JavaScript",
        "Customização avançada de cores, formatos de pontos/cantos e inserção de logotipo central",
        "Preview em tempo real, cópia com 1 clique e exportação em PNG ou SVG vetorial"
      ],
      tech: ["JavaScript", "EMV Pix / CRC16", "HTML5", "CSS3", "SVG"],
      repoUrl: "https://github.com/shoowt/gerador-qrcode-pix",
      liveUrl: ""
    }
  ],

  skills: [
    {
      group: "Back-End & Dados",
      icon: "server",
      items: ["Python", "Java", "Node.js", "PostgreSQL", "Supabase (RLS)", "APIs REST & Webhooks", "POO & Arquitetura"]
    },
    {
      group: "Front-End & Mobile",
      icon: "layout",
      items: ["TypeScript", "JavaScript (ES6+)", "React & Next.js", "HTML5 & CSS3", "Tailwind CSS", "Kotlin (Android)", "PWA"]
    },
    {
      group: "Segurança & Redes",
      icon: "shield",
      items: ["Kali Linux", "Criptografia (AES-256-GCM)", "Diagnóstico de Redes", "Análise de Vulnerabilidades", "Ethical Hacking", "Automação de Segurança"]
    },
    {
      group: "DevOps & Ferramentas",
      icon: "terminal",
      items: ["Git & GitHub", "GitHub Pages", "Docker", "Linux / Terminal", "Vite", "Scripts CLI"]
    }
  ],

  timeline: [
    {
      period: "Em andamento",
      title: "Bacharelado em Engenharia de Software",
      organization: "Universidade de Vassouras — Campus Maricá",
      description:
        "Formação focada em arquitetura de software, engenharia de requisitos, qualidade e projetos práticos — incluindo participação no Hackathon 2026 com o simulador Enigma M3 × AES-256-GCM."
    },
    {
      period: "Em andamento",
      title: "Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS)",
      organization: "UNINTER",
      description:
        "Aprofundamento prático em desenvolvimento de sistemas, programação orientada a objetos, bancos de dados relacionais e desenvolvimento web."
    },
    {
      period: "Contínuo",
      title: "Segurança Cibernética, Redes & Projetos Open Source",
      organization: "Estudo Prático & GitHub (@shoowt)",
      description:
        "Construção contínua de ferramentas de rede em Python, sistemas SaaS full-stack com controle rigoroso de permissões (RLS/RBAC) e laboratórios práticos com Kali Linux."
    }
  ]
};
