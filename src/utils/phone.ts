/** "3204441838" → "(320) 444 1838" */
export const formatPhone = (phone: string) =>
  `(${phone.slice(0, 3)}) ${phone.slice(3, 6)} ${phone.slice(6)}`;
