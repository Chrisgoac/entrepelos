export interface ServiceItem {
  name: string;
  description?: string;
  price: string;
}

export interface ServiceCategory {
  title: string;
  items: ServiceItem[];
}

export interface Review {
  author: string;
  text: string;
}

export interface SiteContent {
  hero: { heading: string; subheading: string };
  about: { heading: string; paragraphs: string[] };
  services: { heading: string; categories: ServiceCategory[] };
  gallery: { heading: string; images: { src: string; alt: string }[] };
  reviews: { heading: string; items: Review[] };
  visit: { heading: string; addressLabel: string; hoursLabel: string; contactLabel: string };
}
