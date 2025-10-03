export type Product = {
  id: string
  name: string
  price: number
  image: string
  description: string
  category: string
}

export const products: Product[] = [
  {
    id: "p-1",
    name: "Minimal Backpack",
    price: 79,
    image: "/minimal-backpack.jpg",
    description: "A durable, lightweight backpack with a clean silhouette and 15-inch laptop sleeve.",
    category: "Bags",
  },
  {
    id: "p-2",
    name: "Wireless Headphones",
    price: 129,
    image: "/wireless-headphones.png",
    description: "Comfortable, over-ear wireless headphones with active noise cancellation.",
    category: "Audio",
  },
  {
    id: "p-3",
    name: "Thermal Bottle",
    price: 29,
    image: "/thermal-bottle.png",
    description: "Insulated stainless steel bottle keeps beverages hot or cold for 12+ hours.",
    category: "Outdoors",
  },
  {
    id: "p-4",
    name: "Everyday Sneakers",
    price: 89,
    image: "/everyday-sneakers.jpg",
    description: "Breathable, versatile sneakers designed for all-day comfort and support.",
    category: "Footwear",
  },
  {
    id: "p-5",
    name: "Desk Lamp",
    price: 49,
    image: "/modern-desk-lamp.png",
    description: "Adjustable LED desk lamp with warm and cool light modes for focused work.",
    category: "Home",
  },
  {
    id: "p-6",
    name: "Canvas Tote",
    price: 25,
    image: "/simple-canvas-tote.png",
    description: "Sturdy canvas tote bag with interior pocket—perfect for daily errands.",
    category: "Bags",
  },
  {
    id: "p-7",
    name: "Smartwatch Lite",
    price: 159,
    image: "/modern-smartwatch.png",
    description: "Track your fitness, notifications, and sleep with a minimalist smartwatch.",
    category: "Wearables",
  },
  {
    id: "p-8",
    name: "Ceramic Mug",
    price: 15,
    image: "/ceramic-mug.png",
    description: "Hand-finished ceramic mug with a comfortable handle and 12oz capacity.",
    category: "Kitchen",
  },
]
