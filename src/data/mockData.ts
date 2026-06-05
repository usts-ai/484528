import { Category, LoyaltyReward, NavItem, Product } from "../types";

export const userData = {
  firstName: "Marie",
  points: 847,
  nextRewardAt: 1000,
  tier: "Or",
  memberSince: "2024",
};

export const categories: Category[] = [
  { id: "viennoiseries", label: "Viennoiseries", emoji: "🥐" },
  { id: "pains", label: "Pains", emoji: "🍞" },
  { id: "patisseries", label: "Pâtisseries", emoji: "🎂" },
  { id: "sandwichs", label: "Sandwichs", emoji: "🥪" },
  { id: "boissons", label: "Boissons", emoji: "☕" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Croissant au beurre",
    description: "Feuilleté doré, beurre AOP",
    price: 1.4,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80",
    category: "viennoiseries",
    badge: "Best-seller",
    points: 14,
  },
  {
    id: "2",
    name: "Pain de campagne",
    description: "Levain naturel, croûte croustillante",
    price: 3.2,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
    category: "pains",
    points: 32,
  },
  {
    id: "3",
    name: "Tarte aux fraises",
    description: "Crème pâtissière, fraises fraîches",
    price: 4.5,
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&q=80",
    category: "patisseries",
    badge: "Nouveau",
    points: 45,
  },
  {
    id: "4",
    name: "Pain au chocolat",
    description: "Chocolat noir 70%, pur beurre",
    price: 1.6,
    image: "https://images.unsplash.com/photo-1623334044303-2410044c8f77?w=600&q=80",
    category: "viennoiseries",
    points: 16,
  },
  {
    id: "5",
    name: "Baguette tradition",
    description: "Farine française, fermentation longue",
    price: 1.2,
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&q=80",
    category: "pains",
    points: 12,
  },
  {
    id: "6",
    name: "Éclair au café",
    description: "Pâte à choux, crème café arabica",
    price: 3.8,
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e5e80e1f?w=600&q=80",
    category: "patisseries",
    points: 38,
  },
];

export const loyaltyRewards: LoyaltyReward[] = [
  { id: "1", title: "Croissant offert", pointsRequired: 200, unlocked: true },
  { id: "2", title: "Réduction 10%", pointsRequired: 500, unlocked: true },
  { id: "3", title: "Box pâtisseries", pointsRequired: 1000, unlocked: false },
  { id: "4", title: "Atelier boulanger", pointsRequired: 2000, unlocked: false },
];

export const navItems: NavItem[] = [
  { id: "accueil", label: "Accueil", icon: "🏠" },
  { id: "menu", label: "Menu", icon: "🥐" },
  { id: "fidelite", label: "Fidélité", icon: "⭐" },
  { id: "panier", label: "Panier", icon: "🛒" },
  { id: "compte", label: "Compte", icon: "👤" },
];

export const heroSlides = [
  {
    id: "1",
    title: "Fraîchement sorti du four",
    subtitle: "Réservez vos favoris avant 10h",
    image: "https://images.unsplash.com/photo-1517433671177-08a25d551f46?w=800&q=80",
    cta: "Réserver maintenant",
  },
  {
    id: "2",
    title: "Double points ce week-end",
    subtitle: "Cumulez plus, économisez plus",
    image: "https://images.unsplash.com/photo-1608198093002-47d5574f5f0c?w=800&q=80",
    cta: "Voir le programme",
  },
];

export const pickupSlots = [
  { time: "08:00", available: true },
  { time: "09:30", available: true },
  { time: "11:00", available: false },
  { time: "12:30", available: true },
  { time: "17:00", available: true },
];
