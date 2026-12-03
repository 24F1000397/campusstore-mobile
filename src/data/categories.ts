export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: '1',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400&q=80&fm=jpg',
  },
  {
    id: '2',
    name: 'Snacks',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=80&fm=jpg',
  },
  {
    id: '3',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80&fm=jpg',
  },
  {
    id: '4',
    name: 'Bottles & Sippers',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80&fm=jpg',
  },
  {
    id: '5',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80&fm=jpg',
  },
  {
    // Valid category with no products yet: used to test ListEmptyComponent.
    id: '6',
    name: 'Lab Essentials',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&q=80&fm=jpg',
  },
];
