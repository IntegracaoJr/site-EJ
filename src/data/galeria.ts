
const path = 'src/assets/fotos/';

const fotos = import.meta.glob<{ default: string }>('../assets/fotos/*.{jpeg,jpg,png,webp}', { eager: true });

const getFoto = (filename: string) => {
  const path = `../assets/fotos/${filename}`;
  const module = fotos[path];
  return module ? module.default : "imagem não encontrada";
};

export const slides = [
  {
    imagem: getFoto('noite_jogos.png'),
    descricao: 'Noite de integração e despedida de alguns membros',
    data: '29 Set 2026',
  },
  {
    imagem: getFoto('boas_vindas.jpg'),
    descricao: 'Noite de integração e despedida de alguns membros',
    data: '29 Set 2026',
  },
  {
    imagem: getFoto('reuniao_blogdelirios.png'),
    descricao: 'Reunião com a Cliente Valeria, dona do BlogDelirios, para fechamento de contrato e prestação de consultoria na construção de seu blog',
    data: '22 Set 2026',
  },
  {
    imagem: getFoto('reuniao_gata_mineira.png'),
    descricao: 'Renovação de contrato entre a Gata Mineira e a Integração Junior',
    data: '2 Out 2026',
  },
  {
    imagem: getFoto('rapport.png'),
    descricao: 'Treinamento interno sobre a técnica rapport',
    data: '14 Out 2026',
  },
  {
    imagem: getFoto('Treinamento_compliance.jpg'),
    descricao: 'Treinamento interno sobre compliance e ética',
    data: '4 Nov 2026',
  },
  {
    imagem: getFoto('Reuniao_novos_membros.jpg'),
    descricao: 'Confraternização e reunião de novos membros.',
    data: '18 Nov 2026',
  },
  {
    imagem: getFoto('dinamica.png'),
    descricao: 'Dinamica de aprimoramento da oratória e na eliminação de ruídos na comunicação',
    data: '25 Nov 2026',
  },
  {
    imagem: getFoto('rede_lave_visita_tecnica.png'),
    descricao: 'Registro de uma das visitas tecnicas que a Integração Junior realizou com a cliente Rede Lave.',
    data: '19 Dez 2026',
  },
  {
    imagem: getFoto('rede_lave_natal.png'),
    descricao: 'Presente de natal entregue pela Integração Júnior a cliente Rede Lave.',
    data: '19 Dez 2026',
  },
  
]