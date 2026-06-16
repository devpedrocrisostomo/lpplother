import { Quote } from "lucide-react";
import { clients, testimonials } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function SocialProof() {
  return (
    <section id="clientes" className="section-pad bg-white">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Clientes e parceiros"
          title="Confianca para empresas que vivem de prazo, acabamento e produtividade."
          text="Setores atendidos e relacao comercial orientada por resposta rapida, suporte tecnico e continuidade operacional."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {clients.map((client) => (
            <div key={client} className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-paper px-4 text-center text-sm font-black text-slate-500">
              {client}
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name + item.role} className="rounded-[8px] border border-slate-200 bg-paper p-6">
              <div className="flex items-center justify-between">
                <Quote className="text-cyan-700" size={18} aria-hidden />
                <div className="flex gap-1 text-cyan-600" aria-label="Avaliacao 5 estrelas">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index}>★</span>
                  ))}
                </div>
              </div>
              <p className="mt-5 text-base leading-7 text-slate-700">"{item.quote}"</p>
              <div className="mt-6">
                <strong className="block text-graphite">{item.name}</strong>
                <span className="text-sm text-slate-500">{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
