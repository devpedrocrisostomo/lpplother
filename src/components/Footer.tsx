import { Instagram, MessageCircle } from "lucide-react";
import { navItems, offices, whatsappUrl } from "@/lib/content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-graphite py-12 text-white">
      <div className="container-page grid gap-10 lg:grid-cols-[1.05fr_0.6fr_1fr_0.5fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/64">
            Distribuidor oficial Mimaki no Ceara e Piaui. Equipamentos, tintas, pecas e assistencia tecnica para impressao digital.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.18em] text-cyanTech">Navegacao</h3>
          <nav className="mt-5 grid gap-3">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="premium-focus rounded-md text-sm text-white/68 transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.18em] text-cyanTech">Unidades</h3>
          <div className="mt-5 grid gap-4">
            {offices.map((office) => (
              <div key={office.title} className="text-sm leading-6 text-white/68">
                <strong className="block text-white">{office.title}</strong>
                <span className="block">{office.address}</span>
                <span className="block">{office.phones}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.18em] text-cyanTech">Contato rapido</h3>
          <div className="mt-5 flex gap-3">
            {[
              { label: "Instagram", icon: Instagram, href: "https://www.instagram.com/plot.ther" },
              { label: "WhatsApp", icon: MessageCircle, href: whatsappUrl }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="premium-focus grid h-10 w-10 place-items-center rounded-[8px] border border-white/14 bg-white/8 text-white transition hover:border-cyanTech hover:text-cyanTech"
                >
                  <Icon size={18} aria-hidden />
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <div className="container-page mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/52 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Plot Ther. Todos os direitos reservados.</p>
        <a href="#" className="premium-focus rounded-md transition hover:text-white">
          Politica de privacidade
        </a>
      </div>
    </footer>
  );
}
