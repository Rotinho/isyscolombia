import type { site as siteData } from "@/data/site";
import type { Offer, Social } from "@/types";

interface Input {
  site: typeof siteData;
  socials: Social[];
  services: Offer[];
  shopItems: Offer[];
}

const catalog = (name: string, type: "Service" | "Product", offers: Offer[]) => ({
  "@type": "OfferCatalog",
  name,
  itemListElement: offers.map((offer) => ({
    "@type": "Offer",
    itemOffered: { "@type": type, name: offer.title, description: offer.text, ...offer.seo },
  })),
});

/** Lo que leen buscadores y agentes: sale de los mismos datos que la página. */
export const structuredData = ({ site, socials, services, shopItems }: Input) => ({
  "@context": "https://schema.org",
  "@type": "ComputerStore",
  name: site.name,
  alternateName: site.legalName,
  description: site.structured.description,
  url: site.url,
  logo: `${site.url}logo.svg`,
  image: `${site.url}og.png`,
  telephone: site.phones.map((phone) => `+57${phone}`),
  email: site.email,
  foundingDate: String(site.founded),
  areaServed: site.structured.areaServed,
  sameAs: socials.map((social) => social.url),
  knowsAbout: site.structured.knowsAbout,
  hasOfferCatalog: [
    catalog("Servicios", "Service", services),
    catalog("Tienda", "Product", shopItems),
  ],
});
