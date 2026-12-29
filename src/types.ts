import type { IconName } from "@/components/ui/Icon/Icon.types";

export interface Problem {
  icon: IconName;
  label: string;
  /** Lo que llega escrito a WhatsApp. */
  message: string;
}

export interface Offer {
  icon: IconName;
  title: string;
  text: string;
  message: string;
  /** Solo para buscadores: cambia lo que haga falta en los datos estructurados. */
  seo?: { name?: string; description?: string; areaServed?: string };
}

export interface TitledText {
  title: string;
  text: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface Social {
  icon: IconName;
  name: string;
  url: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface BrandColor {
  name: string;
  value: string;
  use: string;
}

export interface Promo {
  text: string;
  /** Lo que llega escrito a WhatsApp. */
  message: string;
  /** AAAA-MM-DD */
  from: string;
  /** AAAA-MM-DD, incluido. */
  until: string;
}
