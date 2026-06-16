import { ArrowRight } from "lucide-react";
import { services, whatsappUrl } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <section id="servicos" className="section-pad bg-white">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Solucoes e servicos"
            title="Tudo o que sua operacao precisa para imprimir, recortar e entregar."
            text="Atuacao completa para compra, manutencao, suporte e reposicao de itens criticos."
          />
          <a href="#contato" className="premium-focus inline-flex items-center gap-2 rounded-md text-sm font-black text-cyan-800 hover:text-graphite">
            Falar com especialista <ArrowRight size={17} aria-hidden />
          </a>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="group rounded-[8px] border border-slate-200 bg-paper p-6 transition duration-300 hover:-translate-y-1 hover:border-cyanTech/50 hover:bg-white hover:shadow-premium">
                <span className="grid h-12 w-12 place-items-center rounded-[8px] bg-graphite text-greenTech transition group-hover:bg-cyan-950">
                  <Icon size={24} aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-black text-graphite">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
                <span className="mt-6 inline-flex text-xs font-black uppercase tracking-[0.18em] text-cyan-700">Atendimento sob consulta</span>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="premium-focus inline-flex items-center gap-2 rounded-md text-sm font-black text-cyan-800 hover:text-graphite">
            Solicitar orientacao comercial <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
