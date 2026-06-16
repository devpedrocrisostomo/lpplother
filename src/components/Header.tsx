"use client";

import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { navItems, whatsappUrl } from "@/lib/content";
import { ButtonLink } from "./ButtonLink";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink shadow-[0_18px_42px_rgba(6,27,58,0.24)]">
      <div className="container-page flex h-[var(--header-height)] items-center justify-between gap-6">
        <Logo />

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-3 px-4 lg:flex xl:gap-4" aria-label="Navegacao principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="premium-focus rounded-[8px] border border-white/10 bg-white/6 px-3 py-2 text-[13px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition hover:border-cyanTech/50 hover:bg-white/12 hover:text-cyan-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <ButtonLink
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            variant="primary"
            className="min-h-11 px-4 text-[13px] text-white shadow-[0_18px_40px_rgba(0,181,226,0.18)]"
          >
            <MessageCircle size={18} aria-hidden />
            Fale no WhatsApp
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
          className="premium-focus grid h-11 w-11 place-items-center rounded-[8px] border border-white/16 bg-white/8 text-white lg:hidden"
        >
          {open ? <X size={21} aria-hidden /> : <Menu size={21} aria-hidden />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-ink lg:hidden">
          <nav className="container-page grid gap-2 py-5" aria-label="Navegacao mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="premium-focus rounded-[8px] px-3 py-3 text-sm font-bold text-white/88 hover:bg-white/8"
              >
                {item.label}
              </a>
            ))}
            <ButtonLink
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              className="mt-2 w-full border-white/18 bg-white/8 text-white hover:border-cyanTech hover:bg-white/12"
            >
              <MessageCircle size={18} aria-hidden />
              Fale no WhatsApp
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
