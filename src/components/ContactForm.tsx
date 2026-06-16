"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setState("loading");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(data)),
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (!response.ok) {
        const payload = (await response.json()) as { message?: string };
        throw new Error(payload.message ?? "Nao foi possivel enviar sua mensagem.");
      }

      form.reset();
      setState("success");
      setMessage("Mensagem recebida. A equipe comercial retornara em breve.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Nao foi possivel enviar sua mensagem.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-[8px] border border-slate-200 bg-white p-5 shadow-premium">
      <input className="hidden" type="text" name="company_site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          Nome
          <input name="name" required minLength={2} className="premium-focus min-h-12 rounded-[8px] border border-slate-200 px-4 text-base font-medium text-graphite" placeholder="Seu nome" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-700">
          WhatsApp
          <input name="phone" required minLength={8} className="premium-focus min-h-12 rounded-[8px] border border-slate-200 px-4 text-base font-medium text-graphite" placeholder="(85) 98202-5812" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-bold text-slate-700">
        E-mail
        <input name="email" type="email" required className="premium-focus min-h-12 rounded-[8px] border border-slate-200 px-4 text-base font-medium text-graphite" placeholder="voce@empresa.com.br" />
      </label>
      <label className="grid gap-2 text-sm font-bold text-slate-700">
        O que voce precisa?
        <textarea name="message" required minLength={10} rows={5} className="premium-focus resize-y rounded-[8px] border border-slate-200 px-4 py-3 text-base font-medium text-graphite" placeholder="Conte se precisa de equipamento Mimaki, assistencia tecnica, tintas, vinil, pecas ou suporte." />
      </label>
      <button
        type="submit"
        disabled={state === "loading"}
        className="premium-focus inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-graphite px-5 text-sm font-black text-white transition hover:bg-cyan-950 disabled:cursor-not-allowed disabled:opacity-65"
      >
        <Send size={18} aria-hidden />
        {state === "loading" ? "Enviando..." : "Enviar contato"}
      </button>
      {message ? (
        <p className={`text-sm font-bold ${state === "success" ? "text-emerald-700" : "text-red-700"}`} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
