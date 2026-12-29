/** La fecha de hoy en Colombia, como AAAA-MM-DD. */
export const todayInColombia = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(now);

export const isActive = (from: string, until: string, today: string) =>
  from <= today && today <= until;
