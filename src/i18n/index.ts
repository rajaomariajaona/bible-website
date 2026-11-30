import en from './en';
import fr from './fr';

export type Lang = 'en' | 'fr';

export const copy = (lang: Lang) => (lang === 'fr' ? fr : en);
