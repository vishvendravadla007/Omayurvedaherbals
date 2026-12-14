import { MessageCircle } from "lucide-react";

import { siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(siteConfig.contact.defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-forest text-cream shadow-soft transition-colors hover:bg-forest-deep sm:w-auto sm:justify-start sm:px-5"
    >
      <MessageCircle size={20} aria-hidden="true" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
