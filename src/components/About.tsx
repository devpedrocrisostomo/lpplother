import { differentials, stats } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="quem-somos" className="section-pad bg-paper">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading
          eyebrow="Quem somos"
          title="Distribuidor oficial Mimaki para Ceara e Piaui."
          text="A Plot Ther atua com equipamentos, tintas, pecas e assistencia tecnica para empresas que dependem de impressao digital, recorte e acabamento visual no dia a dia."
        />

        <div className="grid gap-4">
          <div className="rounded-[8px] border border-blue-100 bg-white p-5 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label}>
                  <strong className="block text-lg font-black text-graphite">{item.value}</strong>
                  <span className="mt-1 block text-sm leading-5 text-slate-500">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-base leading-7 text-slate-600">
            Nosso trabalho combina atendimento comercial objetivo com visao tecnica. Ajudamos clientes a escolher equipamentos Mimaki, manter maquinas produtivas e repor consumiveis com mais previsibilidade.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {differentials.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-sm">
                  <Icon className="text-cyan-700" size={22} aria-hidden />
                  <h3 className="mt-4 text-base font-black text-graphite">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
