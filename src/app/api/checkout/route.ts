import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

function parseAmountMxn(raw: unknown): number {
  if (typeof raw === "number" && Number.isFinite(raw)) {
    return raw;
  }
  const str = String(raw || "");
  const match = str.replace(/,/g, "").match(/\d+(\.\d{1,2})?/);
  return match ? parseFloat(match[0]) : 0;
}

export async function POST(req: NextRequest) {
  try {
    const secretKey = process.env.STRIPE_SECRET_KEY;

    if (!secretKey) {
      return NextResponse.json(
        {
          configured: false,
          error:
            "Stripe aún no está activado en este servidor. Agrega STRIPE_SECRET_KEY en las Variables de Entorno de Vercel (o .env.local) para habilitar cobros reales.",
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const amountMxn = parseAmountMxn(body.amount);
    const concept =
      String(body.concept || "Servicio verificado en ManoAmiga").trim();
    const recipientName = String(
      body.recipientName || "Solucionador ManoAmiga"
    ).trim();
    const modality = String(body.modality || "En Línea / Remoto").trim();
    const folio =
      String(body.folio || "").trim() ||
      `MA-NL-${Math.floor(100000 + Math.random() * 900000)}`;
    const customerEmail =
      typeof body.customerEmail === "string" && body.customerEmail.includes("@")
        ? body.customerEmail.trim()
        : undefined;

    if (!amountMxn || amountMxn < 20) {
      return NextResponse.json(
        {
          error:
            "El monto mínimo para procesar un pago en línea con Stripe es de $20 MXN.",
        },
        { status: 400 }
      );
    }

    const stripe = new Stripe(secretKey);
    const origin =
      req.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://manoamiga-app.vercel.app";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: customerEmail,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "mxn",
            unit_amount: Math.round(amountMxn * 100),
            product_data: {
              name: `${concept} (${modality})`,
              description: `Pago protegido ManoAmiga • Especialista: ${recipientName} • Folio: ${folio}`,
            },
          },
        },
      ],
      metadata: {
        folio,
        recipientName,
        modality,
        concept,
        platform: "ManoAmiga Nuevo Leon",
      },
      success_url: `${origin}/?pago=exitoso&folio=${encodeURIComponent(
        folio
      )}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?pago=cancelado&folio=${encodeURIComponent(
        folio
      )}`,
    });

    return NextResponse.json({
      url: session.url,
      sessionId: session.id,
      folio,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error
        ? err.message
        : "No se pudo iniciar la sesión de pago con Stripe.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
