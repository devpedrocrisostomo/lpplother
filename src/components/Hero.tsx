import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { stats, whatsappUrl } from "@/lib/content";
import { ButtonLink } from "./ButtonLink";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-graphite pt-[var(--header-height)] text-white">
      <div className="absolute inset-0 dark-grid opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(0,181,226,0.34),transparent_34%),radial-gradient(circle_at_78%_18%,rgba(29,123,255,0.26),transparent_30%)]" />

      <div className="container-page relative grid min-h-[calc(100svh-92px)] items-center gap-10 py-14 lg:grid-cols-[0.96fr_1.04fr] lg:py-10">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-cyan-100">
            <CheckCircle2 size={16} className="text-cyanTech" aria-hidden />
            Distribuidor oficial Mimaki no Ceara e Piaui
          </div>
          <h1 className="max-w-[11ch] text-balance text-3xl font-black leading-[1.02] md:text-5xl xl:text-[4.3rem]">
            Equipamentos Mimaki, tintas, pecas e assistencia para sua producao digital.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/76">
            A Plot Ther atende empresas de comunicacao visual no Ceara e Piaui com venda consultiva, suporte tecnico e suprimentos para operar com qualidade, prazo e seguranca.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden />
              Solicitar Orcamento
            </ButtonLink>
            <ButtonLink href="#produtos" variant="secondary">
              Conhecer Produtos
              <ArrowRight size={18} aria-hidden />
            </ButtonLink>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label} className="glass-border rounded-[8px] p-4">
                <strong className="block text-lg font-black text-white">{item.value}</strong>
                <span className="mt-1 block text-sm leading-5 text-white/64">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[8px] bg-cyanTech/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[8px] border border-white/12 bg-white/8 shadow-[0_30px_90px_rgba(0,0,0,0.4)]">
            <img
              src="/images/real/plotther-real-01.jpeg"
              alt="Atendimento especializado da Plot Ther em equipamento Mimaki"
              className="aspect-[10/9] h-full w-full object-cover object-[56%_18%] md:aspect-[4/3] lg:aspect-[10/9]"
              fetchPriority="high"
            />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[8px] border border-white/10 bg-white/6 p-4">
              <p className="text-sm font-black text-cyanTech">Suporte tecnico especializado</p>
              <p className="mt-2 text-sm leading-6 text-white/70">Diagnostico, manutencao e orientacao comercial no mesmo atendimento.</p>
            </div>
            <div className="rounded-[8px] border border-white/10 bg-white/6 p-4">
              <p className="text-sm font-black text-cyanTech">Pronta resposta regional</p>
              <p className="mt-2 text-sm leading-6 text-white/70">Operacao atendida por Teresina e Fortaleza com foco em continuidade.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
