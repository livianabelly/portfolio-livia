export const links = {
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
  email: 'seu.email@exemplo.com',
}

export const navItems = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre Mim' },
  { id: 'projetos', label: 'Projetos & Atividades' },
  { id: 'contato', label: 'Contato' },
]

export const technicalSkills = [
  'React',
  'JavaScript (ES6+)',
  'HTML5',
  'CSS3 moderno',
  'Lógica de Programação',
  'Banco de Dados / SQL',
  'Git / GitHub',
  'Vite',
  'Noções de UI/UX',
]

export const softSkills = [
  { title: 'Organização e Planejamento', text: 'Divido tarefas em etapas claras e acompanho o andamento de cada uma.' },
  { title: 'Atenção aos Detalhes', text: 'Reviso alinhamentos, textos e comportamentos antes de entregar.' },
  { title: 'Comunicação Clara', text: 'Explico ideias de forma objetiva, por escrito e visualmente.' },
  { title: 'Aprendizado Rápido', text: 'Aprendo novas ferramentas com facilidade e coloco em prática logo.' },
  { title: 'Trabalho em Equipe', text: 'Colaboro, escuto e contribuo para o resultado do grupo.' },
  { title: 'Comprometimento', text: 'Cumpro prazos e busco entregar resultados consistentes.' },
]

export const projects = [
  {
    id: 'tarefas',
    icon: 'tasks',
    title: 'Organizador Pessoal de Tarefas e Estudos',
    goal: 'Organizar tarefas e estudos em um só lugar, com filtros por categoria e status (pendente, em andamento e concluída).',
    learned: 'Gerenciamento de estado com hooks, renderização de listas, filtros dinâmicos e separação em componentes.',
    tech: ['React', 'JavaScript', 'CSS3', 'Vite'],
    demo: 'https://github.com/',
    code: 'https://github.com/',
  },
  {
    id: 'metas',
    icon: 'chart',
    title: 'Calculadora e Painel de Metas',
    goal: 'Acompanhar metas pessoais e acadêmicas com indicadores de progresso atualizados em tempo real.',
    learned: 'Cálculos derivados do estado, validação de entradas, lógica de programação aplicada e feedback visual imediato.',
    tech: ['React', 'JavaScript ES6+', 'CSS Grid', 'Git'],
    demo: 'https://github.com/',
    code: 'https://github.com/',
  },
  {
    id: 'portfolio',
    icon: 'layout',
    title: 'Portfólio Pessoal Responsivo',
    goal: 'Apresentar minha trajetória de forma clara, com layout limpo e adaptado a qualquer tamanho de tela.',
    learned: 'Componentização reutilizável, design responsivo, hierarquia visual e publicação no GitHub Pages.',
    tech: ['React', 'Vite', 'CSS3', 'GitHub Pages'],
    demo: 'https://github.com/',
    code: 'https://github.com/',
  },
]

export const pillars = [
  { icon: 'school', title: 'Formação no SENAI', text: 'Base técnica sólida em Desenvolvimento de Sistemas, unindo teoria e prática.' },
  { icon: 'team', title: 'Projetos em Equipe', text: 'Experiência dividindo tarefas, alinhando ideias e entregando em conjunto.' },
  { icon: 'book', title: 'Organização de Estudos', text: 'Rotina planejada, metas semanais e revisão constante do conteúdo.' },
  { icon: 'growth', title: 'Evolução Contínua', text: 'Cada projeto novo é uma oportunidade de aprender e aprimorar o anterior.' },
]
