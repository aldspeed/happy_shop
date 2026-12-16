export type TabId = 'inicio' | 'ofertas' | 'clube' | 'cadastro';

export interface CustomerProfile {
  uid: string;
  fullName: string;
  email?: string;
  address: string;
  phone: string;
  cpf: string;
  registrationNumber: string;
  happyCoins: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  category: string;
  coinCost: number;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface RedemptionRecord {
  id: string;
  customerId: string;
  registrationNumber: string;
  rewardId: string;
  rewardTitle: string;
  coinCost: number;
  status: 'pending' | 'delivered' | 'cancelled';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StoreProduct {
  id: string;
  name: string;
  category: 'Capinhas' | 'Tablets' | 'Carregamento & Áudio' | 'Películas & Suportes';
  compatibility: string;
  description: string;
  highlights: string[];
  originalPrice: number;
  promoPrice: number;
  coinsEarned: number;
  imageUrl: string;
  tag?: string;
}

export interface NewsArticle {
  id: string;
  category: string;
  publishedAt: string;
  readTime: string;
  title: string;
  summary: string;
  fullText: string[];
  imageUrl?: string;
}

export interface CareTip {
  id: string;
  index: string;
  title: string;
  summary: string;
  checklist: string[];
}
