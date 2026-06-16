import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  company_site?: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const payload = (await request.json()) as ContactPayload;
  const name = payload.name?.trim() ?? "";
  const phone = payload.phone?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const message = payload.message?.trim() ?? "";

  if (payload.company_site) {
    return NextResponse.json({ ok: true });
  }

  if (name.length < 2 || phone.length < 8 || !isEmail(email) || message.length < 10) {
    return NextResponse.json(
      { message: "Preencha nome, WhatsApp, e-mail valido e uma mensagem com mais detalhes." },
      { status: 400 }
    );
  }

  // Integrar aqui com CRM, e-mail transacional ou webhook comercial.
  return NextResponse.json({
    ok: true,
    lead: {
      name,
      phone,
      email,
      message
    }
  });
}
