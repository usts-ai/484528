export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  badge?: string;
  points: number;
}

export interface Category {
  id: string;
  label: string;
  emoji: string;
}

export interface LoyaltyReward {
  id: string;
  title: string;
  pointsRequired: number;
  unlocked: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
}
