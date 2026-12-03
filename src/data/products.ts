export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

// categoryId must match an id in src/data/categories.ts
export const products: Product[] = [
  // 1 — Stationery
  {
    id: 'p1',
    categoryId: '1',
    name: 'A5 Ruled Notebooks',
    price: 165,
    quantity: 'Pack of 3 · 172 pages',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80&fm=jpg',
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Smooth Gel Pens — Black',
    price: 50,
    quantity: 'Pack of 5',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=80&fm=jpg',
  },
  {
    id: 'p3',
    categoryId: '1',
    name: 'Hardbound Lecture Journal',
    price: 220,
    quantity: '1 journal · 200 pages',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&q=80&fm=jpg',
  },

  // 2 — Snacks
  {
    id: 'p4',
    categoryId: '2',
    name: 'Masala Potato Chips',
    price: 20,
    quantity: '52 g',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=80&fm=jpg',
  },
  {
    id: 'p5',
    categoryId: '2',
    name: 'Choco Chip Cookies',
    price: 40,
    quantity: '150 g',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80&fm=jpg',
  },
  {
    id: 'p6',
    categoryId: '2',
    name: 'Dark Chocolate Bar',
    price: 99,
    quantity: '80 g',
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&q=80&fm=jpg',
  },

  // 3 — Study Gear
  {
    id: 'p7',
    categoryId: '3',
    name: 'Over-Ear Study Headphones',
    price: 1299,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80&fm=jpg',
  },
  {
    id: 'p8',
    categoryId: '3',
    name: 'Desk Calculator',
    price: 650,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1564939558297-fc396f18e5c7?w=400&q=80&fm=jpg',
  },
  {
    id: 'p9',
    categoryId: '3',
    name: 'Compact Wireless Keyboard',
    price: 999,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80&fm=jpg',
  },

  // 4 — Bottles & Sippers
  {
    id: 'p10',
    categoryId: '4',
    name: 'Insulated Steel Bottle',
    price: 549,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80&fm=jpg',
  },
  {
    id: 'p11',
    categoryId: '4',
    name: 'Clear Sipper Bottle',
    price: 199,
    quantity: '1 litre',
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&q=80&fm=jpg',
  },

  // 5 — Room Essentials
  {
    id: 'p12',
    categoryId: '5',
    name: 'LED Desk Lamp',
    price: 799,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80&fm=jpg',
  },
  {
    id: 'p13',
    categoryId: '5',
    name: 'Soft Hostel Pillow',
    price: 349,
    quantity: '1 pillow · 45 x 70 cm',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&q=80&fm=jpg',
  },
  {
    id: 'p14',
    categoryId: '5',
    name: 'Ceramic Coffee Mug',
    price: 149,
    quantity: '350 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80&fm=jpg',
  },
];
