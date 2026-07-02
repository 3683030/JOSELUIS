export type Language = 'es' | 'en';

export type Theme = 'light' | 'dark' | 'nature';

export type FontSize = 'pequeno' | 'medio' | 'normal' | 'grande' | 'extragrande';

export const fontSizeValues: Record<FontSize, number> = {
  pequeno: 12,
  medio: 14,
  normal: 16,
  grande: 18,
  extragrande: 20,
};

export interface NavItem {
  label: string;
  path: string;
}

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface Photo {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export interface ServiceItem {
  titleKey: string;
  descKey: string;
  icon: string;
}

export interface TeamMember {
  name: string;
  roleKey: string;
  photo: string;
  bioKey: string;
}

export interface Testimonial {
  name: string;
  company: string;
  textKey: string;
  avatar: string;
}

export interface FaqItem {
  questionKey: string;
  answerKey: string;
}
