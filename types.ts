
export enum Language {
  EN = 'en',
  FR = 'fr',
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
}

export enum PageRoute {
  HOME = 'home',
  WHO_WE_ARE = 'who-we-are', // Qui sommes-nous
  WHAT_WE_DO = 'what-we-do', // Que faisons-nous / Services
  CONTACT = 'contact',
}

export interface NavItem {
  id: PageRoute;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  details?: string[];
  image: string;
}

export interface Translations {
  [Language.EN]: Record<string, string>;
  [Language.FR]: Record<string, string>;
}
