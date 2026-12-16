import { NextResponse } from "next/server";
import { createAdminClient } from "../../../lib/supabase-admin";
import { verifyWebhookSignature } from "../../../lib/stripe";
import {PLANS} from "../../../lib/public-pricing";

export const dynamic = "force-dynamic";

const STATUS_MAP: Record<string, string> = {
  paid: "betaald",
  open: "open",
  uncollectible: "mislukt",
  void: "geannuleerd",
  draft: "concept",
};

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    console.error("STRIPE_WEBHOOK_SECRET ontbreekt — webhook genegeerd.");
    return NextResponse.json({ error: "Webhook niet geconfigureerd" }, { status: 500 });
  }

  const payload = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature || !verifyWebhookSignature(payload, signature, secret)) {
    return NextResponse.json({ error: "Ongeldige signature" }, { status: 400 });
  }

  const event = JSON.parse(payload);
  const db = createAdminClient();

  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        const session=event.data.object;
        if(session.mode!=="subscription"||session.payment_status!=="paid"||typeof session.customer!=="string"||typeof session.subscription!=="string")break;
        const uid=session.metadata?.ms_user_id;const key=session.metadata?.ms_plan;
        const plan=PLANS.find(p=>p.key===key&&!p.from);
        if(!uid||session.client_reference_id!==uid||!plan)break;
        const {data:intake,error:ie}=await db.from("ms_intakes").select("plan_key,checkout_approved,contract_accepted_at").eq("client_id",uid).single();
        if(ie)throw ie;if(!intake?.checkout_approved||!intake.contract_accepted_at||intake.plan_key!==key)break;
        const {data:p,error:pe}=await db.from("profiles").select("stripe_customer_id,stripe_subscription_id").eq("id",uid).single();
        if(pe)throw pe;if(p.stripe_subscription_id&&p.stripe_subscription_id!==session.subscription)throw Error("Conflicting subscription");
        const {error}=await db.from("profiles").update({stripe_customer_id:session.customer,stripe_subscription_id:session.subscription,subscription:plan.key,subscription_price:plan.price}).eq("id",uid);
        if(error)throw error;break;
      }
      case "invoice.paid":
      case "invoice.payment_failed":
      case "invoice.finalized":
      case "invoice.updated": {
        const invoice = event.data.object;
        const customerId: string | null = invoice.customer ?? null;
        if (!customerId) break;

        const { data: profile } = await db
          .from("profiles")
          .select("id")
          .eq("stripe_customer_id", customerId)
          .maybeSingle();

        if (!profile) {
          console.warn(`Geen profiel gevonden voor Stripe customer ${customerId}`);
          break;
        }

        const dateTs = invoice.status_transitions?.paid_at ?? invoice.created;
        const date = new Date(dateTs * 1000).toISOString().slice(0, 10);
        const amount = (invoice.status==="paid" ? (invoice.amount_paid??0) : (invoice.amount_due??0)) / 100;
        const status = STATUS_MAP[invoice.status as string] ?? invoice.status;
        const pdfUrl = invoice.invoice_pdf ?? invoice.hosted_invoice_url ?? null;

        const {error:invoiceError}=await db.from("invoices").upsert({
          id: invoice.id,
          client_id: profile.id,
          date,
          amount,
          status,
          pdf_url: pdfUrl,
        });
        if(invoiceError)throw invoiceError;
        break;
      }
      default:
        // Andere events negeren we voorlopig
        break;
    }
  } catch (e) {
    console.error("Stripe webhook fout:", e);
    return NextResponse.json({ error: "Verwerking mislukt" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
