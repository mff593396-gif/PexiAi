
export enum SubscriptionPlan {
  NONE = 'NONE',
  STARTER = 'STARTER',
  PRO = 'PRO',
  PREMIUM = 'PREMIUM'
}

export interface User {
  id: string;
  name: string;
  email: string;
  points: number;
  subscription: SubscriptionPlan;
  isLoggedIn: boolean;
}

export interface ResearchRequest {
  topic: string;
  type: string;
  pageCount: number;
  language: 'ar' | 'en';
  style: string;
  files?: File[];
}

export interface UsageHistory {
  id: string;
  action: string;
  pointsSpent: number;
  date: string;
  details: string;
}
