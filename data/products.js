const products = [
  {
    id: "chelsea-noir",
    name: "The Chelsea — Noir",
    category: "Men's",
    price: 228,
    oldPrice: null,
    badge: "NEW",
    accent: "#4C6EF5",
    image:
      "https://images.unsplash.com/photo-1735476878910-91e02d125919?fm=jpg&q=80&w=900&auto=format&fit=crop",
    sizes: [7, 8, 9, 10, 11, 12, 13],
    description:
      "A refined black leather boot with a clean, low-profile silhouette. Sharp enough for the office, tough enough for the weekend.",
    details: ["Full-grain leather upper", "Reinforced leather sole", "Hand-finished edges", "Made to break in, not break down"],
  },
  {
    id: "ridgeline-umber",
    name: "The Ridgeline — Umber",
    category: "Men's",
    price: 250,
    oldPrice: 290,
    badge: "SALE",
    accent: "#7C5A3A",
    image:
      "https://images.unsplash.com/photo-1505233676147-accd9c73eb1b?fm=jpg&q=80&w=900&auto=format&fit=crop",
    sizes: [7, 8, 9, 10, 11, 12, 13],
    description:
      "A rugged lace-up boot in rich umber leather, built for trail and city alike. A reinforced sole and lace-up collar keep every step steady.",
    details: ["Oiled full-grain leather", "Reinforced lace-up collar", "Durable lug outsole", "Water-resistant construction"],
  },
  {
    id: "chukka-cognac",
    name: "The Chukka — Cognac",
    category: "Men's",
    price: 195,
    oldPrice: null,
    badge: "HOT",
    accent: "#B5793A",
    image:
      "https://images.unsplash.com/photo-1616244916660-d135a013d1f8?fm=jpg&q=80&w=900&auto=format&fit=crop",
    sizes: [7, 8, 9, 10, 11, 12, 13],
    description:
      "A minimal lace-up chukka in a rich cognac leather. Understated, versatile, and built on a lightweight sole for all-day comfort.",
    details: ["Vegetable-tanned leather", "Lightweight cushioned sole", "Breathable leather lining", "Classic round toe"],
  },
  {
    id: "fieldman-brown",
    name: "The Fieldman — Brown",
    category: "Men's",
    price: 215,
    oldPrice: null,
    badge: null,
    accent: "#6B4E33",
    image:
      "https://images.unsplash.com/photo-1575987116913-e96e7d490b8a?fm=jpg&q=80&w=900&auto=format&fit=crop",
    sizes: [7, 8, 9, 10, 11, 12, 13],
    description:
      "A dependable everyday leather boot, worn in and broken in for the long haul. Simple, sturdy, and built without excess.",
    details: ["Full-grain leather", "Cushioned insole", "Durable rubber sole", "Reinforced heel counter"],
  },
  {
    id: "wexford-suede",
    name: "The Wexford — Suede Tan",
    category: "Women's",
    price: 289,
    oldPrice: null,
    badge: "NEW",
    accent: "#8B5E4A",
    image:
      "https://images.unsplash.com/photo-1732708862072-d2f9e578e531?fm=jpg&q=80&w=900&auto=format&fit=crop",
    sizes: [5, 6, 7, 8, 9, 10, 11],
    description:
      "A tall suede boot with a close, elegant fit from ankle to knee. A timeless staple that pairs equally well with denim or a dress.",
    details: ["Soft suede leather shaft", "Interior calf zip", "Stacked block heel", "Reinforced arch support"],
  },
  {
    id: "marchetti-noir",
    name: "The Marchetti — Noir",
    category: "Women's",
    price: 245,
    oldPrice: 275,
    badge: "SALE",
    accent: "#2E3440",
    image:
      "https://images.unsplash.com/photo-1677680128251-58bc3b25f9ec?fm=jpg&q=80&w=900&auto=format&fit=crop",
    sizes: [5, 6, 7, 8, 9, 10, 11],
    description:
      "A sleek black heeled boot with a sculpted silhouette. Effortless to dress up or down, from the office to a night out.",
    details: ["Smooth leather upper", "Block heel for all-day wear", "Side zip closure", "Cushioned footbed"],
  },
  {
    id: "aldridge-plum",
    name: "The Aldridge — Plum Suede",
    category: "Women's",
    price: 188,
    oldPrice: null,
    badge: "HOT",
    accent: "#6B5271",
    image:
      "https://images.unsplash.com/photo-1572922535199-d890ff7c3294?fm=jpg&q=80&w=900&auto=format&fit=crop",
    sizes: [5, 6, 7, 8, 9, 10, 11],
    description:
      "A soft suede ankle boot in a distinctive plum tone, finished with a crepe sole for a lighter, more casual step.",
    details: ["Suede leather upper", "Crepe rubber sole", "Side zip closure", "Cotton twill lining"],
  },
  {
    id: "harlow-cognac",
    name: "The Harlow — Cognac",
    category: "Women's",
    price: 232,
    oldPrice: null,
    badge: null,
    accent: "#9C6B3E",
    image:
      "https://images.unsplash.com/photo-1629026833652-5769ed598140?fm=jpg&q=80&w=900&auto=format&fit=crop",
    sizes: [5, 6, 7, 8, 9, 10, 11],
    description:
      "A versatile cognac leather boot with a relaxed, everyday silhouette. Effortless with jeans, a skirt, or anything in between.",
    details: ["Rich cognac leather", "Comfort-cushioned footbed", "Durable stacked heel", "Breathable lining"],
  },
];

export function getAllProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((p) => p.id === id);
}

export default products;
