export interface Episode {
  slug: string;
  category: 'Imala Gootaa' | 'Margaa Show' | 'Aadaa fi Seenaa' | 'Studio Special';
  kind: string;
  title: string;
  time: string;
  currentTime: string;
  image: string;
  aspect: 'video' | '4/3';
  alt: string;
  description: string;
  searchText: string;
  schedule?: string;
}

export const episodes: Episode[] = [
  {
    slug: 'studio-special',
    category: 'Studio Special',
    kind: 'Studio Special',
    title: 'Marii Addaa Istuudiyoo Margaa Show',
    time: '56:40',
    currentTime: '18:14',
    image: '/images/studio-special.png',
    aspect: 'video',
    alt: 'Marii Addaa Istuudiyoo Margaa Show studio discussion',
    description:
      'Marii bal’aa seenaa jireenyaa, aadaa, muuxannoo fi dhimmoota hawaasaa irratti keessummoota waliin istuudiyoo Margaa Show keessatti taasifame.',
    searchText: 'Marii Addaa Istuudiyoo Margaa Show Studio Special',
    schedule: 'Finfinnee Studio Broadcast',
  },
  {
    slug: 'dr-dhaabasaa-moosisaa',
    category: 'Imala Gootaa',
    kind: 'Imala Gootaa · Sambata Xiqqaa',
    title: 'Dr. Dhaabasaa Moosisaa',
    time: '48:20',
    currentTime: '16:08',
    image: '/images/dr-dhaabasaa-moosisaa.png',
    aspect: '4/3',
    alt: 'Dr. Dhaabasaa Moosisaa with Margaa Angaasuu',
    description:
      'Gaaffii fi deebii addaa Dr. Dhaabasaa Moosisaa fi Margaa Angaasuu waliin sagantaa Imala Gootaa irratti seenaa jireenyaa, muuxannoo fi yaada hawaasummaa irratti taasifame.',
    searchText: 'Dr. Dhaabasaa Moosisaa Imala Gootaa Sambata Xiqqaa',
    schedule: 'Sambata Xiqqaa · 3:00–4:00',
  },
  {
    slug: 'enj-esaayyaas-camadaa',
    category: 'Margaa Show',
    kind: 'Margaa Show · Sanbata Xiqqaa',
    title: 'Enj. Esaayyaas Camadaa',
    time: '54:12',
    currentTime: '12:45',
    image: '/images/enj-esaayyaas-camadaa.png',
    aspect: '4/3',
    alt: 'Enj. Esaayyaas Camadaa with Margaa Angaasuu',
    description:
      'Marii qulqullina qabu Enj. Esaayyaas Camadaa fi Margaa Angaasuu waliin waa’ee muuxannoo ogummaa, imala jireenyaa fi gumaacha hawaasaa irratti taasifame.',
    searchText: 'Enj. Esaayyaas Camadaa Margaa Show Sanbata Xiqqaa',
    schedule: 'Sanbata Xiqqaa · Galgala 3:00–4:00',
  },
  {
    slug: 'obsee-hawaas',
    category: 'Margaa Show',
    kind: 'Margaa Show · Galgala 3:00–4:00',
    title: 'Obsee Hawaas',
    time: '42:15',
    currentTime: '09:32',
    image: '/images/obsee-hawaas.png',
    aspect: '4/3',
    alt: 'Obsee Hawaas with Margaa Angaasuu on Margaa Show',
    description:
      'Gaaffii fi deebii Obsee Hawaas waliin seenaa jireenyaa, aartii fi yaada hawaasummaa irratti sagantaa Margaa Show irratti taasifame.',
    searchText: 'Obsee Hawaas Margaa Show Sanbata Xiqqaa Galgala',
    schedule: 'Sanbata Xiqqaa · Galgala 3:00–4:00',
  },
  {
    slug: 'maatii-haaji-adam',
    category: 'Imala Gootaa',
    kind: 'Imala Gootaa',
    title: 'Maatii Haaji Adam Saaddoo',
    time: '58:40',
    currentTime: '21:10',
    image: '/images/maatii-haaji-adam.png',
    aspect: '4/3',
    alt: 'Maatii Haaji Adam Saaddoo — Mussa Adam Saddoo and Mahammud Muhammad with Margaa Angaasuu',
    description:
      'Seenaa fi galmee dhalootaa Maatii Haaji Adam Saaddoo — Mussa Adam Saddoo fi Mahammud Muhammad — waliin sagantaa Imala Gootaa irratti qophaa’e.',
    searchText: 'Maatii Haaji Adam Saaddoo Mussa Adam Saddoo Mahammud Muhammad Imala Gootaa',
    schedule: 'Sanbata Xiqqaa · Galgala 3:00–4:00',
  },
  {
    slug: 'uraaga',
    category: 'Aadaa fi Seenaa',
    kind: 'Aadaa fi Seenaa',
    title: 'Angafti Lafaa Uraaga',
    time: '51:05',
    currentTime: '14:22',
    image: '/images/uraaga.png',
    aspect: 'video',
    alt: 'Angafti Lafaa Uraaga — Addaam Uraaga irraa dhalate',
    description:
      'Marii seenaa fi aadaa waa’ee Angafti Lafaa Uraaga, Angafti Namaa Uraaga — Addaam Uraaga irraa dhalate — irratti taasifame.',
    searchText: 'Angafti Lafaa Uraaga Addaam Uraaga Aadaa fi Seenaa',
    schedule: 'Aadaa fi Seenaa · Margaa Show',
  },
];

export const categories = ['all', 'Imala Gootaa', 'Margaa Show', 'Aadaa fi Seenaa'] as const;
