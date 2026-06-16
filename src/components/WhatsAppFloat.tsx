"use client";

import { Send, X } from "lucide-react";
import { useState } from "react";
import { whatsappUrl } from "@/lib/content";

function WhatsAppMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className} fill="none">
      <path
        fill="currentColor"
        d="M27.2 4.78A15.22 15.22 0 0 0 16.38.25C7.95.25 1.1 7.08 1.1 15.48c0 2.7.71 5.34 2.05 7.67L.75 31.75l8.86-2.33a15.34 15.34 0 0 0 6.74 1.57h.01c8.42 0 15.27-6.83 15.27-15.24 0-4.08-1.59-7.91-4.43-10.97Zm-10.83 23.6h-.01a12.8 12.8 0 0 1-6.52-1.79l-.47-.28-5.26 1.38 1.41-5.12-.31-.52a12.58 12.58 0 0 1-1.94-6.57c0-6.98 5.71-12.66 12.74-12.66 3.39 0 6.58 1.31 8.97 3.71a12.54 12.54 0 0 1 3.72 8.95c0 6.98-5.73 12.66-12.73 12.66Z"
      />
      <path
        fill="currentColor"
        d="M23.98 19.37c-.4-.2-2.33-1.15-2.69-1.28-.36-.13-.63-.2-.9.2-.26.39-1.03 1.28-1.25 1.54-.23.26-.46.3-.85.1-.4-.19-1.67-.61-3.19-1.95-1.17-1.03-1.96-2.3-2.19-2.69-.23-.39-.02-.6.17-.8.18-.17.39-.46.59-.69.2-.23.26-.4.39-.66.13-.27.06-.5-.03-.7-.1-.2-.9-2.15-1.23-2.95-.32-.77-.64-.66-.89-.67h-.76c-.26 0-.69.1-1.05.5-.36.4-1.38 1.35-1.38 3.29 0 1.94 1.42 3.81 1.61 4.08.2.26 2.78 4.25 6.74 5.95.94.41 1.68.65 2.25.83.95.3 1.82.25 2.5.15.76-.11 2.33-.95 2.66-1.87.33-.92.33-1.7.23-1.86-.1-.17-.36-.27-.76-.46Z"
      />
    </svg>
  );
}

export function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {isOpen ? (
        <div className="w-[calc(100vw-32px)] max-w-[400px] overflow-hidden rounded-[28px] border border-emerald-300/40 bg-white shadow-[0_28px_80px_rgba(6,27,58,0.26)]">
          <div className="flex items-center justify-between bg-[#25D366] px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <WhatsAppMark className="h-7 w-7" />
              <span className="text-[1.15rem] font-black">WhatsApp</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar WhatsApp"
              className="premium-focus inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/20 text-white transition hover:bg-black/30"
            >
              <X size={18} />
            </button>
          </div>

          <div className="bg-[#F3FBF5] px-5 py-5">
            <div className="relative rounded-[24px] border border-slate-200 bg-white px-5 py-5 text-left text-graphite shadow-[0_14px_32px_rgba(6,27,58,0.12)]">
              <span className="absolute -left-2 bottom-5 h-4 w-4 rotate-45 rounded-[4px] border-b border-l border-slate-200 bg-white" />
              <p className="m-0 text-[1.05rem] font-medium leading-7">
                Ola!
                <br />
                Como posso te ajudar?
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="premium-focus mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 text-base font-black text-white shadow-[0_18px_36px_rgba(37,211,102,0.28)] transition hover:brightness-95"
            >
              <Send size={20} />
              Enviar Mensagem
            </a>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label="Abrir atendimento no WhatsApp"
        className="premium-focus inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_24px_52px_rgba(37,211,102,0.35)] transition hover:-translate-y-0.5 hover:brightness-95"
      >
        {isOpen ? <X size={28} /> : <WhatsAppMark className="h-9 w-9" />}
      </button>
    </div>
  );
}
