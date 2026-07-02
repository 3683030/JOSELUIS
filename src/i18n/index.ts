import { es } from './es';
import { en } from './en';
import type { Language } from '../types';

const translations: Record<Language, typeof es> = { es, en };

export function t(lang: Language, key: string): string {
  const keys = key.split('.');
  let value: any = translations[lang];
  for (const k of keys) {
    value = value?.[k];
  }
  return value ?? key;
}
