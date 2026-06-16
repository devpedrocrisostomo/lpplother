type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  inverse?: boolean;
};

export function SectionHeading({ eyebrow, title, text, align = "left", inverse = false }: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className={`mb-3 text-xs font-black uppercase tracking-[0.24em] ${inverse ? "text-greenTech" : "text-cyan-700"}`}>
        {eyebrow}
      </p>
      <h2 className={`text-balance text-3xl font-black leading-tight md:text-4xl ${inverse ? "text-white" : "text-graphite"}`}>
        {title}
      </h2>
      {text ? (
        <p className={`mt-4 text-base leading-7 ${inverse ? "text-white/72" : "text-slate-600"}`}>{text}</p>
      ) : null}
    </div>
  );
}
