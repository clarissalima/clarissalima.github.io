import type {
  EducationItem,
  ExperienceItem,
  HighlightItem,
  Profile,
  ProjectCase,
  ProjectFilterOption,
  SkillGroup,
  SkillTabOption,
  WorldStation,
} from '@/types/portfolio'

export const PROFILE: Profile = {
  name: 'Clarissa Lima',
  role: 'Engenheira de Software Full Stack',
  location: 'João Pessoa, PB',
  educationShort: 'Ciência da Computação — UFPB (2026)',
  headline: 'Engenheira de Software focada em aplicações web,',
  headlineEmphasis: 'APIs',
  headlineSuffix: 'e desempenho.',
  summary:
    'Bacharela em Ciência da Computação (UFPB, 2026) com experiência no desenvolvimento ponta a ponta, manutenção e evolução de sistemas web em produção e APIs REST (TypeScript, JavaScript, Vue.js, PHP, Java e MySQL), além de vivência em observabilidade de alto volume/ultra baixa latência (B3, C++, Grafana), qualidade de software e usabilidade (RNP, Cypress) e segurança em integrações.',
  email: 'clarissa.lima65@gmail.com',
  githubUrl: 'https://github.com/clarissalima',
  linkedinUrl: 'https://www.linkedin.com/in/clarissa-lima-583046211/',
  // Omitido da interface pública respeitando o commit "retira celular" (43b2b11).
  // Caso queira reativar futuramente, preencha com: 'https://wa.me/5583988860705'
  whatsappUrl: '',
}

export const HIGHLIGHTS: HighlightItem[] = [
  { label: 'Atuação', value: 'Full Stack · APIs · QA' },
  { label: 'Formação', value: 'Bacharelado CC · UFPB' },
  { label: 'Idiomas', value: 'PT Nativo · EN Interm. alto' },
  { label: 'Base', value: 'João Pessoa – PB' },
]

export const WORLD_STATIONS: WorldStation[] = [
  {
    id: 'inicio',
    wp: '00',
    shortLabel: 'Fazendinha',
    biomeLabel: 'Manhã na Fazendinha',
    align: 'left',
    catSay: 'Miau! Role para viajar pela fazendinha.',
    dotColor: '#EBB64B',
  },
  {
    id: 'sobre',
    wp: '01',
    shortLabel: 'Riacho',
    biomeLabel: 'Prado & Riacho',
    align: 'right',
    catSay: 'Toque na água do riacho pra ver o peixinho!',
    dotColor: '#6DA35C',
  },
  {
    id: 'projetos',
    wp: '02',
    shortLabel: 'Celeiro',
    biomeLabel: 'Entardecer no Celeiro',
    align: 'left',
    catSay: '5 cases reais! Toque na lanterna do celeiro.',
    dotColor: '#E38A3B',
  },
  {
    id: 'experiencia',
    wp: '03',
    shortLabel: 'Floresta',
    biomeLabel: 'Floresta das Lanternas',
    align: 'right',
    catSay: 'Pausa pro livro! Toque nas lanternas da trilha.',
    dotColor: '#8B7EC4',
  },
  {
    id: 'habilidades',
    wp: '04',
    shortLabel: 'Estrelas',
    biomeLabel: 'Céu das Estrelas',
    align: 'left',
    catSay: 'Clique no céu para pedir uma estrela cadente!',
    dotColor: '#7DA6D8',
  },
  {
    id: 'contato',
    wp: '05',
    shortLabel: 'Fogueira',
    biomeLabel: 'Fogueira sob as Estrelas',
    align: 'center',
    catSay: 'Fogueira quentinha! Toque nela ou mande um oi.',
    dotColor: '#F4C553',
  },
]

export const PROJECT_FILTERS: ProjectFilterOption[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'fullstack', label: 'Full Stack & Web' },
  { id: 'performance', label: 'Observabilidade & QA' },
  { id: 'mobile', label: 'Mobile & Ensino' },
]

export const PROJECTS: ProjectCase[] = [
  {
    id: 'qstione',
    index: '01',
    category: 'fullstack',
    featured: true,
    eyebrow: 'QSTIONE · 2025 – 2026',
    title: 'Plataforma Educacional Web em Produção',
    summary:
      'Desenvolvimento ponta a ponta, manutenção e evolução de plataforma corporativa de gestão de avaliações, questões e métricas com foco em estabilidade e segurança.',
    context:
      'Atuação iniciada como estagiária e evoluída para Desenvolvedora de Sistemas Júnior II em time ágil (Scrum), participando da especificação até a entrega em produção.',
    deliverables: [
      'Evolução de recursos de avaliações, questões e métricas com TypeScript, JavaScript, Vue.js, PHP, Java e MySQL.',
      'Refatoração de arquitetura MVC priorizando legibilidade, baixo acoplamento e compatibilidade.',
      'Consumo e integração de APIs REST com plataformas externas, investigação de causa raiz de falhas/bugs e documentação técnica.',
      'Práticas de segurança em integrações: prevenção de SQL Injection e proteção de tokens.',
    ],
    tags: [
      'TypeScript',
      'Vue.js',
      'Java',
      'PHP',
      'MySQL',
      'APIs REST',
      'Arquitetura MVC',
      'Segurança',
      'Scrum',
    ],
  },
  {
    id: 'b3',
    index: '02',
    category: 'performance',
    eyebrow: 'B3 · 2024 – 2025',
    title: 'Observabilidade em Ultra Baixa Latência',
    summary:
      'Pesquisa de soluções de análise de desempenho e observabilidade no mercado financeiro, com simulações de alto volume em C++ e monitoramento no Grafana.',
    context:
      'Projeto de pesquisa aplicada voltado a cenários de ultra baixa latência (ULL) no mercado financeiro, investigando comportamento sob carga intensa.',
    deliverables: [
      'Desenvolvimento de simulações em C++ reproduzindo milhões de mensagens simultâneas de múltiplas aplicações em um servidor.',
      'Acompanhamento e análise de métricas de desempenho no Grafana.',
      'Pesquisa de soluções para análise de desempenho e observabilidade em ultra baixa latência (ULL).',
    ],
    tags: ['C++', 'Grafana', 'Observabilidade', 'Ultra Baixa Latência', 'Desempenho'],
  },
  {
    id: 'rnp',
    index: '03',
    category: 'performance',
    eyebrow: 'RNP · 2025 – 2026',
    title: 'Engenharia de Qualidade & App Gamificado',
    summary:
      'Execução de testes funcionais, de usabilidade e de desempenho, análise de padrões de falhas e apoio em aplicativo móvel gamificado de segurança cibernética.',
    context:
      'Pesquisa em Engenharia de Software com foco em QA para apoiar a qualidade e a experiência do usuário nas aplicações do projeto.',
    deliverables: [
      'Execução de testes funcionais, de usabilidade e de desempenho para apoiar qualidade e experiência do usuário.',
      'Análise de comportamento de aplicações para identificação de padrões de falhas e defeitos.',
      'Contato prático com Cypress e apoio no desenvolvimento de aplicativo móvel gamificado em segurança cibernética.',
    ],
    tags: [
      'Cypress',
      'QA',
      'Testes Funcionais',
      'Usabilidade',
      'Desempenho',
      'Segurança Cibernética',
    ],
  },
  {
    id: 'novetech',
    index: '04',
    category: 'mobile',
    eyebrow: 'NOVETECH · Wear OS',
    title: 'Aplicativo Wear OS para Saúde',
    summary:
      'Desenvolvimento de aplicação para dispositivos vestíveis Wear OS em Kotlin, voltada ao contexto de saúde.',
    context:
      'Construção de interface e lógica adaptadas às restrições de tela e à interação direta em relógios inteligentes.',
    deliverables: [
      'Desenvolvimento de aplicação para dispositivos vestíveis Wear OS utilizando Kotlin.',
      'Adaptação da experiência e dos fluxos ao contexto de saúde em dispositivos vestíveis.',
    ],
    tags: ['Kotlin', 'Wear OS', 'Mobile', 'Saúde'],
  },
  {
    id: 'react-ensino',
    index: '05',
    category: 'fullstack',
    secondaryCategories: ['mobile'],
    eyebrow: 'Projetos & Comunidade',
    title: 'Projetos Web com React & Ensino de Tecnologia',
    summary:
      'Projetos pessoais e acadêmicos com React, experiência ministrando aulas de HTML e CSS e voluntariado em inclusão tecnológica e robótica.',
    context:
      'Atuação complementar unindo desenvolvimento front-end moderno e ensino de computação em escolas públicas e comunidades quilombolas.',
    deliverables: [
      'Desenvolvimento de projetos pessoais e acadêmicos com React.',
      'Experiência ministrando aulas de HTML e CSS.',
      'Voluntariado no projeto Meninas na Ciência da Computação.',
      'Ensino de lógica de programação e robótica em escolas públicas e comunidades quilombolas.',
    ],
    tags: ['React', 'HTML5', 'CSS3', 'Ensino', 'Robótica', 'Voluntariado'],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'qstione-jr',
    company: 'QSTIONE',
    role: 'Desenvolvedora de Sistemas Júnior II',
    period: 'jan/2026 – out/2026',
    summary:
      'Desenvolvimento ponta a ponta, evolução e estabilidade de plataforma educacional web em produção (gestão de avaliações, questões e métricas) com TypeScript, JavaScript, Vue.js, PHP, Java e MySQL.',
    highlights: [
      'Refatoração de arquitetura MVC priorizando legibilidade, baixo acoplamento e compatibilidade.',
      'Consumo e integração de APIs REST com plataformas externas, investigação de causa raiz de falhas/bugs e documentação técnica.',
      'Práticas de segurança em integrações: prevenção de SQL Injection e proteção de tokens.',
      'Atuação em time ágil (Scrum/Agile) com Git.',
    ],
  },
  {
    id: 'qstione-estagio',
    company: 'QSTIONE',
    role: 'Estagiária em Desenvolvimento Web',
    period: 'set/2025 – jan/2026',
    summary:
      'Especificação, análise de requisitos funcionais, desenvolvimento, testes e documentação técnica com Java e PHP, além de pesquisa e proposição de melhorias arquiteturais para os sistemas em desenvolvimento.',
  },
  {
    id: 'rnp',
    company: 'RNP',
    role: 'Pesquisadora em Engenharia de Software (Foco em QA)',
    period: 'jan/2025 – jun/2026',
    summary:
      'Execução de testes funcionais, de usabilidade e de desempenho para apoiar qualidade e experiência do usuário, análise de comportamento de aplicações para identificar padrões de falhas, contato com Cypress e apoio no desenvolvimento de aplicativo móvel gamificado em segurança cibernética.',
  },
  {
    id: 'b3',
    company: 'B3',
    role: 'Pesquisadora de Observabilidade e Desempenho',
    period: 'jan/2024 – fev/2025',
    summary:
      'Pesquisa de soluções para análise de desempenho e observabilidade em ultra baixa latência (ULL) no mercado financeiro, com simulações em C++ reproduzindo milhões de mensagens simultâneas e acompanhamento de métricas no Grafana.',
  },
]

export const EDUCATION: EducationItem = {
  institution: 'Universidade Federal da Paraíba (UFPB)',
  degree: 'Bacharelado em Ciência da Computação',
  period: '2021 – 2026',
  activities:
    'Voluntariado no projeto Meninas na Ciência da Computação e ensino de lógica de programação e robótica em escolas públicas e comunidades quilombolas.',
}

export const SKILL_TABS: SkillTabOption[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'frontend', label: 'Front-end' },
  { id: 'backend', label: 'Back-end & Dados' },
  { id: 'cloud', label: 'Cloud, QA & Segurança' },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    index: '01',
    tab: 'frontend',
    title: 'Front-end & Interface',
    description:
      'Interfaces responsivas, semântica web, arquitetura de componentes e padrões modernos de layout.',
    items: [
      'TypeScript',
      'JavaScript',
      'Vue.js',
      'React',
      'HTML5',
      'CSS3',
      'Responsividade',
      'Flexbox',
      'CSS Grid',
      'Mobile-First',
      'Microfrontends (fundamentos)',
    ],
  },
  {
    id: 'backend',
    index: '02',
    tab: 'backend',
    title: 'Back-end, APIs & Dados',
    description:
      'APIs REST, arquitetura MVC, modelagem relacional, bancos de dados e conhecimentos em sistemas distribuídos.',
    items: [
      'APIs REST',
      'Java',
      'PHP',
      'C++',
      'Arquitetura MVC',
      'Padrões de Projeto',
      'MySQL',
      'PostgreSQL',
      'SQL',
      'Modelagem Relacional',
      'MongoDB',
      'Node.js',
      'NestJS',
      'BFF',
      'Spring Boot',
      'Spring Cloud',
      'Laravel',
      'Yii',
      'Microsserviços',
      'RabbitMQ',
    ],
  },
  {
    id: 'cloud',
    index: '03',
    tab: 'cloud',
    title: 'Cloud, Containers & CI/CD',
    description:
      'Versionamento, pipelines de integração contínua, conteinerização e serviços AWS.',
    items: [
      'Git',
      'GitLab CI/CD',
      'Docker',
      'Kubernetes',
      'Helm',
      'AWS S3',
      'AWS CloudFront',
      'AWS EKS',
      'AWS ECR',
      'Scrum',
      'Agile',
    ],
  },
  {
    id: 'qa-security',
    index: '04',
    tab: 'cloud',
    title: 'Observabilidade, Qualidade & Segurança',
    description:
      'Monitoramento de métricas, testes funcionais e automatizados, qualidade de código e proteção em integrações.',
    items: [
      'Grafana',
      'Dynatrace',
      'Testes funcionais',
      'Usabilidade',
      'Desempenho',
      'Cypress',
      'Jest',
      'React Testing Library',
      'Supertest',
      'ESLint',
      'Prettier',
      'Husky',
      'SonarQube',
      'Prevenção de SQL Injection',
      'Proteção de tokens',
      'Keycloak',
      'JWT',
      'OAuth2',
    ],
  },
]
