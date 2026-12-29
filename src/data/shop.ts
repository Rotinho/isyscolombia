import type { Offer } from "@/types";

export const shopItems: Offer[] = [
  {
    icon: "accessory",
    title: "Accesorios",
    text: "Teclados, mouse, parlantes, bases, convertidores y cables de todo tipo.",
    message: "Hola, quiero consultar por un accesorio.",
    seo: {
      name: "Accesorios para computador",
    },
  },
  {
    icon: "part",
    title: "Repuestos",
    text: "Pantallas, discos duros, memorias RAM, cargadores para portátil y baterías.",
    message: "Hola, quiero consultar por un repuesto.",
    seo: {
      name: "Repuestos para computador",
    },
  },
  {
    icon: "computer",
    title: "Equipos",
    text: "Computadores, pc gamers e impresoras nuevos y usados. Para negocio y hogar.",
    message: "Hola, quiero consultar por un equipo.",
    seo: {
      name: "Computadores nuevos y usados",
    },
  },
];
