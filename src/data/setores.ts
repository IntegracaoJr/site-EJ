import { Globe, Megaphone, Users, User } from 'lucide-react';

const avatars = import.meta.glob<{ default: string }>('../assets/pessoal/*.{jpeg,jpg,png,webp}', { eager: true });

const getAvatar = (filename: string) => {
  const path = `../assets/pessoal/${filename}`;
  const module = avatars[path];
  return module ? module.default : avatars[`../assets/pessoal/padrao.jpeg`].default;
};

export const sectors = [
  {
    id: 'diretoria',
    name: 'Diretoria Executiva',
    icon: User,
    description: 'Gestão estratégica e administrativa da empresa júnior.',
    services: [
    ],
    members: [
      { name: "Noemi Santos de Oliveira", curso: "ADS", role: "Presidente", link: "https://linkedin.com/in/noemi-santoss", avatar: getAvatar('noemi.jpeg') },
      { name: "Renato Pereira Rodrigues Júnior", curso: "Administração", role: "Vice Presidente", link: "https://linkedin.com/in/renato-junior-aa383a227", avatar: getAvatar('renato.jpeg') },
      { name: "Guilherme Vinicius Valbonetti Andrade Silva", curso: "ADS", role: "Secretário Executivo", link: "https://linkedin.com/in/guilherme-vinicius-valbonetti", avatar: getAvatar('guilherme.jpeg') },
    ]
  },
  {
    id: 'projetos',
    name: 'Projetos & TI',
    icon: Globe,
    description: 'Desenvolvimento de soluções digitais e engenharia de software sob medida.',
    services: [
      {
        title: 'E-commerce & Marketplaces',
        description: 'Estruturação de lojas online e integração com Shopee, Mercado Livre e TikTok Shop, além de consultoria para credenciamento de pontos de coleta e retirada.',
      },
      {
        title: 'Canais Digitais & Atendimento',
        description: 'Configuração profissional de WhatsApp Business comercial (catálogos e automações) e criação de Linktree estratégico para Instagram.',
      },
      {
        title: 'Desenvolvimento Web',
        description: 'Sites institucionais, landing pages e plataformas web completas para o seu negócio.',
      },
      {
        title: 'Soluções em Tecnologia',
        description: 'Automação, sistemas internos e aplicações personalizadas para otimizar resultados.',
      },
    ],
    members: [
      { name: "Melissa Vitor da Silva", curso: "SI", role: "Gerente de Projetos", link: "https://linkedin.com/in/melissavitor", avatar: getAvatar('melissa.jpeg') },
      { name: "Gabriela Marques dos Santos Nascimento", curso: "SI", role: "Auxiliar de Projetos", link: "https://linkedin.com/in/gabriela-marques-663a27209", avatar: getAvatar('gabriela.jpeg') },
      { name: "Leonardo Mendes Jorge Soares", curso: "ADS", role: "Auxiliar de Projetos", link: "https://www.linkedin.com/in/leonardo-mendes-jorge-soares-81899b39a", avatar: getAvatar('leonardo.jpeg') },
      { name: "Matheus Lucas Gonçalves de Carvalho Oliveira", curso: "ADS", role: "Auxiliar de Projetos", link: "https://linkedin.com/in/matheus-l-oliveira", avatar: getAvatar('matheus.jpeg') },
      { name: "Yallison Régis Mercês", curso: "ADS", role: "Auxiliar de Projetos", link: "https://linkedin.com/in/yallison", avatar: getAvatar('yallison.jpeg') },
      { name: "Thales Cauã Martins Antunes ", curso: "ADS", role: "Auxiliar de Projetos", link: "https://linkedin.com/in/thales-martins-996652364", avatar: getAvatar('thales.jpeg') },
      { name: "Daniel Luk Kardei Martins", curso: "ADS", role: "Auxiliar de Projetos", link: "https://linkedin.com/in/daniel-martins-a711ba2a7/", avatar: getAvatar('daniel.jpeg') },
      { name: "Eduardo Medeiros de Moraes", curso: "ADS", role: "Auxiliar de Projetos", link: "https://www.linkedin.com/in/eduardo-medeiros-78388725b/", avatar: getAvatar('eduardo.jpeg') },
    ]
  },
  {
    id: 'marketing',
    name: 'Comunicação',
    icon: Megaphone,
    description: 'Posicionamento de marca e captação de clientes.',
    services: [
      {
        title: 'Gestão Estratégica de Redes Sociais',
        description: 'Planejamento editorial, criação de conteúdos e calendário de postagens pensados para fortalecer o relacionamento com o público e gerar autoridade digital.',
      },
      {
        title: 'Design Gráfico & Materiais de Divulgação',
        description: 'Produção de artes para feeds, stories, banners, panfletos, cartões de visita e peças promocionais alinhadas à identidade da sua empresa.',
      },
      {
        title: 'Marketing Digital',
        description: 'Estratégias de redes sociais, construção de identidade visual e campanhas de divulgação.',
      },
    ],
    members: [
      { name: "Francielle Carolina de Sousa de Lima", curso: "Psicologia", role: "Auxiliar de Marketing", link: "https://linkedin.com/in/francielle-carolina-lima-1b3027220", avatar: getAvatar('francielle.jpeg') },
      { name: "Lucas Augusto Medeiros de Ramos", curso: "ADS", role: "Auxiliar de Marketing", link: "https://linkedin.com/in/lucas-ramos-b7314822b", avatar: getAvatar('lucas.jpeg') },
      { name: "Julia Leite Silva", curso: "ADS", role: "Auxiliar de Marketing", link: "https://linkedin.com/in/julia-leite-silva-a3a793226", avatar: getAvatar('julia.jpeg') },
      { name: "Gabrielly Carolina Américo Silva", curso: "ADS", role: "Auxiliar de Marketing", link: "https://linkedin.com/in/gabrielly-américo-85b8ba314", avatar: getAvatar('gabrielly.jpeg') },
      { name: "Marcus Vinicius Andrade", curso: "ADS", role: "Auxiliar de Marketing", link: "https://linkedin.com/in/marcus-vacosta", avatar: getAvatar('marcus.jpeg') },
      { name: "Ana Tassia Ferreira da Silva", curso: "ADS", role: "Auxiliar de Marketing", link: "https://linkedin.com/in/ana-tassia-ferreira-a58301374", avatar: getAvatar('ana.jpeg') },
      { name: "Raissa Cecilia Mendonça Matos", curso: "ADS", role: "Auxiliar de Marketing", link: "https://linkedin.com/in/raissa-mendonça-85b8ba314", avatar: getAvatar('raissa.jpeg') },
    ]
  },
  {
    id: 'gp',
    name: 'Gente e Gestão',
    icon: Users,
    description: 'Desenvolvimento profissional, posicionamento e preparação para o mercado.',
    services: [
      {
        title: 'Construção de Currículo Profissional',
        description: 'Elaboração de um currículo personalizado, organizado e alinhado às exigências do mercado. Inclui análise da trajetória acadêmica e profissional, destacando experiências e competências. Entrega em dois modelos: tradicional (Word) e estético (Canva/PDF).',
      },
      {
        title: 'Desenvolvimento de Perfil no LinkedIn',
        description: 'Otimização completa do perfil para aumentar a visibilidade e atrair oportunidades. Inclui análise, melhoria de seções principais, orientações sobre networking, produção de conteúdo e um texto estratégico pronto.',
      },
      {
        title: 'Entrevista Simulada',
        description: 'Simulação prática conduzida por consultores, próxima à realidade dos processos seletivos. O cliente recebe feedback personalizado sobre comunicação, postura, organização de respostas e pontos de melhoria.',
      }
    ],
    members: [
      { name: "Maria Eduarda Cota França", curso: "Administração", role: "Assistente Administrativo", link: "https://linkedin.com/in/maria-eduarda-5a5657388", avatar: getAvatar('mariaE.jpeg') },
      { name: "Victor Hugo Soares Costa", curso: "ADS", role: "Assistente Administrativo", link: "https://www.linkedin.com/in/victor-hugo-7792b6379/", avatar: getAvatar('victor.jpeg') }
    ]
  }
];
