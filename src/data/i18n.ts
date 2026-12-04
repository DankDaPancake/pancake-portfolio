import coffee from '../themes/coffee/config.json';
import type { Locale } from '../themes/types';
export type { Locale } from '../themes/types';

const translations = coffee.copy;
export type Translation = Record<keyof typeof translations, string>;

export function getTranslation(locale: Locale): Translation {
  const entries = Object.entries(translations).map(([key, copy]) => {
    const value = copy[locale];
    if (typeof value !== 'string') throw new Error(`Missing translation: ${locale}/${key}`);
    return [key, value] as const;
  });
  return Object.fromEntries(entries) as Translation;
}
