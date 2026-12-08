import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getWhatsAppUrl } from '../../config/contact';

export function WhatsAppFloat() {
  const whatsappUrl = getWhatsAppUrl();

  if (!whatsappUrl) {
    return (
      <Link
        to="/contact"
        aria-label="Discuss your project"
        title="Discuss your project"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#171B20] px-4 py-3 text-sm font-medium text-[#F7F6F2] shadow-lg ring-1 ring-white/15 transition-transform duration-200 hover:scale-105 hover:bg-[#E87832] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87832]"
      >
        <MessageCircle className="h-5 w-5 text-[#E87832] group-hover:text-white" />
        <span className="hidden sm:inline">Enquire Now</span>
      </Link>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat with SACH Construction Mastery on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#1ebe5d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#171B20]"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
