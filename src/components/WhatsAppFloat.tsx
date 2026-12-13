'use client';
import { usePathname } from 'next/navigation';
import { whatsappLink } from '@/lib/contact';
import WhatsAppIcon from './WhatsAppIcon';

// Shown to parents on the selling and account pages only, never inside a lesson or a map,
// so a child playing does not tap it by accident.
// /checkout has its own big "send the receipt" button, so the float stays off it.
// Not on forms either (signup/login): it would sit over the fields on a phone.
const PARENT_PAGES = ['/', '/plans', '/pricing', '/parents', '/books', '/receipt', '/coming-soon'];

export default function WhatsAppFloat() {
  const path = usePathname() || '/';
  if (!PARENT_PAGES.includes(path)) return null;
  return (
    <a href={whatsappLink('السلام عليكم، عندي سؤال عن Pixa World')} target="_blank" rel="noopener noreferrer"
      aria-label="كلمنا على واتساب"
      className="fixed z-[60] left-4 bottom-24 md:bottom-6 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-xl shadow-black/30 hover:scale-105 transition-transform">
      <WhatsAppIcon size={30} />
    </a>
  );
}
