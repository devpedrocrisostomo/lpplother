import { contacts, offices, whatsappUrl } from "@/lib/content";
import { ButtonLink } from "./ButtonLink";
import { ContactForm } from "./ContactForm";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contato" className="section-pad bg-paper">
      <div className="container-page grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Contato"
            title="Fale com quem entende da sua operacao."
            text="Solicite cotacao, agende uma avaliacao tecnica ou tire duvidas sobre equipamentos Mimaki, tintas, pecas e consumiveis."
          />
          <div className="mt-8 grid gap-3">
            {contacts.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined} className="premium-focus flex items-center gap-4 rounded-[8px] border border-slate-200 bg-white p-4 transition hover:border-cyanTech/60 hover:shadow-premium">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[8px] bg-graphite text-greenTech">
                    <Icon size={21} aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm font-black text-graphite">{item.label}</span>
                    <span className="block text-sm text-slate-600">{item.value}</span>
                  </span>
                </a>
              );
            })}
          </div>

          <div className="mt-8 grid gap-4">
            {offices.map((office) => (
              <article key={office.title} className="rounded-[8px] border border-blue-100 bg-white p-5 shadow-sm">
                <h3 className="text-base font-black text-graphite">{office.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{office.address}</p>
                <p className="mt-2 text-sm font-bold text-blue-700">{office.phones}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-5">
          <ContactForm />
          <div className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-700">Atendimento direto</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">Se preferir, fale direto no WhatsApp para receber retorno comercial sem preencher o formulario.</p>
            <div className="mt-4">
              <ButtonLink href={whatsappUrl} target="_blank" rel="noreferrer" variant="dark">
                Atendimento comercial via WhatsApp
              </ButtonLink>
            </div>
          </div>
          <div className="overflow-hidden rounded-[8px] border border-slate-200 bg-white">
            <iframe
              title="Mapa da Plot Ther Fortaleza"
              src="https://www.google.com/maps?q=Av%20Doutor%20Silas%20Munguba%203530%20Itaperi%20Fortaleza%20CE&output=embed"
              className="h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
