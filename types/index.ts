export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string | "Market Price";
  isMarketPrice?: boolean;
  isFavourite?: boolean;
  imagePath?: string;
  category: MenuCategory;
}

export type MenuCategory =
  | "live-seafood"
  | "fish"
  | "claypot"
  | "vegetables"
  | "soups"
  | "rice-noodles"
  | "desserts-drinks";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "tanks" | "conveyor" | "dishes" | "dining";
}

export interface HowItWorksStep {
  step: number;
  icon: string;
  title: string;
  description: string;
}

export interface GoodForCard {
  icon: string;
  title: string;
  description: string;
}

export interface Award {
  title: string;
  body: string;
}
