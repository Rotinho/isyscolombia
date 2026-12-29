import type { Promo } from "@/types";

/**
 * Promociones de la franja. Se ve la primera vigente; sin ninguna, no aparece nada.
 * Las fechas son de Colombia e incluyen los dos días. Vencida, se oculta sola.
 *
 * {
 *   text: "Este diciembre, descuentos en accesorios.",
 *   message: "Hola, quiero saber de los descuentos en accesorios.",
 *   from: "2027-12-01",
 *   until: "2027-12-31",
 * },
 */
export const promos: Promo[] = [];

/** Solo en desarrollo, con `?promo` en la dirección: para ver cómo se ve. */
export const examplePromo: Promo = {
  text: "Este diciembre, descuentos en accesorios.",
  message: "Hola, quiero saber de los descuentos en accesorios.",
  from: "2000-01-01",
  until: "2999-12-31",
};
