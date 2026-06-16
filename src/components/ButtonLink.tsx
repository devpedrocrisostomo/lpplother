import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
};

const variants = {
  primary:
    "bg-greenTech text-white shadow-[0_18px_40px_rgba(29,123,255,0.28)] hover:bg-cyanTech",
  secondary:
    "border border-white/24 bg-white/10 text-white hover:border-cyanTech/70 hover:bg-white/16",
  dark: "bg-graphite text-white shadow-premium hover:bg-cyan-950"
};

export function ButtonLink({ children, variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return (
    <a
      className={`premium-focus inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] px-5 text-sm font-bold transition duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
