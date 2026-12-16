export type TrendDirection = 'up' | 'down' | 'neutral';

export interface ThemeTokens {
  primaryGold: string;
  goldHover: string;
  darkHeader: string;
  darkSurface: string;
  whatsappGreen: string;
  pageBg: string;
}

export interface SiteBranding {
  brandName: string;
  tagline: string;
  dateTimeText: string;
  trustBadgeText: string;
  copyrightText: string;
  updatedFooterText: string;
}

export interface HeroContent {
  headline: string;
  subtitle: string;
  ctaLabel: string;
}

export interface HeroRateCard {
  id: 'gold' | 'silver' | 'usd' | 'currency';
  title: string;
  value: string;
  numericValue: number;
  changeText: string;
  subLabel: string;
  trend: TrendDirection;
  buttonText: string;
}

export interface MetalRateItem {
  id: string;
  name: string;
  price: string;
  unit: string;
  trend: TrendDirection;
  iconKey: 'platinum' | 'copper' | 'aluminium' | 'steel' | 'sariya' | 'scrap';
}

export interface ConstructionRateItem {
  id: string;
  name: string;
  price: string;
  unit: string;
  trend: TrendDirection;
  iconKey: 'cement' | 'bricks' | 'sand' | 'crush' | 'sariya';
}

export interface NewsItem {
  id: string;
  title: string;
  timestamp: string;
  category: string;
  thumbType: 'gold' | 'silver' | 'dollar';
  summary: string;
  body: string[];
}

export interface GuideItem {
  id: string;
  title: string;
  readTime: string;
  thumbType: 'rings' | 'coins' | 'calculator';
  summary: string;
  sections: { heading: string; content: string }[];
}

export interface CurrencyRateRow {
  code: string;
  name: string;
  buying: number;
  selling: number;
  change: string;
  trend: TrendDirection;
}

export interface WhatsAppBannerData {
  title: string;
  subtitle: string;
  buttonText: string;
  phoneNumber: string;
}

export interface CalculatorCardData {
  title: string;
  buttonText: string;
  items: { id: 'gold' | 'silver' | 'currency' | 'purity'; label: string }[];
}

export interface SocialLinksConfig {
  title: string;
  subtitle: string;
  note: string;
  whatsappVipUrl: string;
  whatsappFreeUrl: string;
  tiktokUrl: string;
  facebookUrl: string;
}

export interface PortalData {
  theme: ThemeTokens;
  branding: SiteBranding;
  hero: HeroContent;
  heroCards: HeroRateCard[];
  metalRates: MetalRateItem[];
  constructionRates: ConstructionRateItem[];
  calculatorCard: CalculatorCardData;
  news: NewsItem[];
  guides: GuideItem[];
  currencies: CurrencyRateRow[];
  whatsapp: WhatsAppBannerData;
  socialLinks: SocialLinksConfig;
}
