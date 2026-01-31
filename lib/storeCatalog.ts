export type StoreItem = {
  id: string;
  name: string;
  points: number;
  image?: string;
  accent: string;
};

export const STORE_ITEMS: StoreItem[] = [
  {
    id: 'notebook',
    name: 'Notebook',
    points: 150,
    image: '/store_items/bookv2.png',
    accent: 'from-[#ff4a62]/25 via-[#cb01b6]/15 to-transparent',
  },
  {
    id: 'pens',
    name: 'Pens',
    points: 150,
    image: '/store_items/pen.png',
    accent: 'from-[#84fab0]/20 via-[#8fd3f4]/12 to-transparent',
  },
  {
    id: 'mug',
    name: 'Mug',
    points: 600,
    image: '/store_items/mug.png',
    accent: 'from-[#ffd166]/20 via-[#f97316]/12 to-transparent',
  },
  {
    id: 'totebag',
    name: 'Tote Bag',
    points: 150,
    image: '/store_items/totbag.png',
    accent: 'from-[#ffd166]/20 via-[#ef476f]/12 to-transparent',
  },
  {
    id: 'brooch',
    name: 'Brooch',
    points: 150,
    image: '/store_items/brosh.png',
    accent: 'from-[#9aa3b2]/22 via-[#ec0144]/12 to-transparent',
  },
  {
    id: 'keychain-middle',
    name: 'Keychain Middle',
    points: 150,
    image: '/store_items/keychain.png',
    accent: 'from-[#fcb69f]/22 via-[#ff8fab]/12 to-transparent',
  },
];

const BASE_STORE_CATALOG = STORE_ITEMS.reduce(
  (accumulator, item) => {
    accumulator[item.id] = {
      id: item.id,
      name: item.name,
      points: item.points,
      image: item.image,
    };
    return accumulator;
  },
  {} as Record<string, { id: string; name: string; points: number; image?: string }>
);

const EXTRA_STORE_CATALOG: Record<
  string,
  { id: string; name: string; points: number; image?: string }
> = {
  cap: {
    id: 'cap',
    name: 'Cap',
    points: 150,
    image: '/store_items/cap.png',
  },
};

export const STORE_CATALOG: Record<
  string,
  {
    id: string;
    name: string;
    points: number;
    image?: string;
  }
> = {
  ...BASE_STORE_CATALOG,
  ...EXTRA_STORE_CATALOG,
};

export const STOCK_LIMITS: Record<string, number> = {
  notebook: 700,
  pens: 1500,
  cap: 350,
  mug: 800,
  totebag: 2000,
  brooch: 4000,
  'keychain-middle': 1000,
};
