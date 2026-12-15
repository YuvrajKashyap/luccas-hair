import type { Service } from "@/types";

export const haircut: Service = {
  id: "mens-cuts",
  name: "Men's Cuts",
  category: "Men's cuts / grooming",
  summary:
    "Classic cuts, modern styles, and everything in between. Clean. Precise. Tailored to you.",
  price: "$20",
  duration: "20 minutes",
  status: "confirmed",
};

export const services: Service[] = [
  haircut,
  {
    id: "fades",
    name: "Fades",
    category: "Men's cuts / grooming",
    summary: "Low, mid, high - skin fades done right. Seamless. Crisp. Clean.",
    price: "$20",
    duration: "30 minutes",
    status: "placeholder",
  },
  {
    id: "beard-trim",
    name: "Beard Trim",
    category: "Men's cuts / grooming",
    summary: "Beard trims, line-ups, and hot towel finishes. Look sharp. Feel refreshed.",
    price: "$20",
    duration: "15 minutes",
    status: "placeholder",
  },
  {
    id: "cut-beard",
    name: "Cut + Beard",
    category: "Men's cuts / grooming",
    summary: "The perfect combination. Dialed-in cut with a clean, sharp beard finish.",
    price: "$20",
    duration: "40 minutes",
    status: "placeholder",
  },
  {
    id: "grooming",
    name: "Grooming",
    category: "Men's cuts / grooming",
    summary:
      "Scalp treatments, styling, and product recommendations to keep you looking your best.",
    price: "$20",
    duration: "15 minutes",
    status: "placeholder",
  },
  {
    id: "kids-seniors",
    name: "Kids & Seniors",
    category: "Men's cuts / grooming",
    summary: "Great haircuts for the young and the experienced.",
    price: "$20",
    duration: "20 minutes",
    status: "placeholder",
  },
];
