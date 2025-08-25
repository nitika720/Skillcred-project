
import type { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Classic Red Sneakers",
    price: 79.99,
    tags: ["red", "shoes", "sneakers", "casual", "under 100"],
    imageUrl: "https://picsum.photos/seed/redsneakers/600/600",
  },
  {
    id: 2,
    name: "Leather Office Shoes",
    price: 129.99,
    tags: ["black", "shoes", "leather", "formal", "office", "over 100"],
    imageUrl: "https://picsum.photos/seed/officeshoes/600/600",
  },
  {
    id: 3,
    name: "Blue Running Shoes",
    price: 99.99,
    tags: ["blue", "shoes", "sneakers", "sport", "running", "under 100"],
    imageUrl: "https://picsum.photos/seed/runningshoes/600/600",
  },
  {
    id: 4,
    name: "White Summer Sandals",
    price: 59.99,
    tags: ["white", "sandals", "summer", "casual", "under 100"],
    imageUrl: "https://picsum.photos/seed/sandals/600/600",
  },
  {
    id: 5,
    name: "Brown Hiking Boots",
    price: 189.99,
    tags: ["brown", "boots", "hiking", "outdoor", "over 100"],
    imageUrl: "https://picsum.photos/seed/hikingboots/600/600",
  },
  {
    id: 6,
    name: "Stylish High Heels",
    price: 149.99,
    tags: ["black", "heels", "formal", "elegant", "over 100"],
    imageUrl: "https://picsum.photos/seed/highheels/600/600",
  },
];
