export interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    title: "Smart Watch",
    image: "/watch.jpg",
    price: 99,
    description: "High-quality wireless headphones with noise cancellation and 20 hours of battery life.",
  },
  {
    id: 2,
    title: "Products",
    image: "/p1.webp",
    price: 149,
    description: "Stay connected with a stylish smartwatch offering health tracking and message alerts.",
  },
  {
    id: 3,
    title: "Big Sale ",
    image: "/product2.jpg",
    price: 79,
    description: "Portable Bluetooth speaker with powerful sound and waterproof design.",
  },
];
