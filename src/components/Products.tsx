import { ArrowRight } from "lucide-react";
import { products, whatsappUrl } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Products() {
  return (
    <section id="produtos" className="section-pad bg-paper">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Produtos Plot Ther"
          title="Equipamentos, tintas e consumiveis Mimaki para sua operacao."
          text="Portifolio real da Plot Ther, com foco em impressao digital, suporte tecnico e pronta resposta comercial."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((item, index) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-[8px] border border-blue-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyanTech/50 hover:shadow-premium"
            >
              <div className="relative min-h-64 overflow-hidden bg-blue-950 text-white">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading={index < 2 ? "eager" : "lazy"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/78 via-blue-950/10 to-transparent" />
                <span className="absolute left-5 top-5 inline-flex rounded-full border border-white/24 bg-blue-950/72 px-3 py-1 text-xs font-black tracking-[0.12em] backdrop-blur">
                  {item.icon}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-black text-graphite">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="premium-focus inline-flex items-center gap-2 rounded-md text-sm font-black text-blue-700 transition hover:text-graphite"
          >
            Receber catalogo e cotacao <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
