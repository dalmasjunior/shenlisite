import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { site } from "@/config/site";

export function WhatsAppFab() {
  return <Link className="whatsapp-fab" href={site.contact.naturology} target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp para agendar atendimento de Naturologia"><MessageCircle size={23} aria-hidden="true" /></Link>;
}
