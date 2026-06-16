import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/content";
import { ButtonLink } from "./ButtonLink";

export function CommercialCta() {
  return (
    <section className="bg-gradient-to-br from-blue-950 via-graphite to-blue-800 py-14 text-white">
      <div className="container-page grid gap-6 rounded-[8px] border border-white/10 bg-white/6 p-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-cyanTech">Conversao comercial</p>
          <h2 className="mt-3 text-balance text-3xl font-black leading-tight md:text-4xl">
            Seu equipamento parou? Nos resolvemos.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/72">
            Chame a Plot Ther para avaliar sua necessidade, indicar a solucao correta e acelerar o retorno da sua producao.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <ButtonLink href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={19} aria-hidden />
            Chamar no WhatsApp
          </ButtonLink>
          <ButtonLink href="#contato" variant="secondary">
            Enviar formulario
            <ArrowRight size={18} aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
