// One place for the payment wallet and the WhatsApp line.
// The same number is used for wallet / InstaPay transfers and for WhatsApp.
export const WALLET_NUMBER = '01515023109';
/** International form for wa.me links (Egypt +20, leading 0 dropped). */
export const WHATSAPP_INTL = '201515023109';

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_INTL}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
