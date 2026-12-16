import {NextResponse} from "next/server";
import {verifiedUser,createAdminClient} from "../../../lib/supabase-admin";
import {PLANS} from "../../../lib/public-pricing";
import {createCheckout} from "../../../lib/stripe";
export async function POST(req:Request){
 if(process.env.MS_CHECKOUT_ENABLED!=="true")return NextResponse.json({error:"Online betalingen zijn nog niet geactiveerd."},{status:503});
 const user=await verifiedUser(req);if(!user?.email||!user.email_confirmed_at)return NextResponse.json({error:"Login vereist"},{status:401});
 const db=createAdminClient();const {data:p,error:pe}=await db.from("profiles").select("stripe_customer_id,stripe_subscription_id").eq("id",user.id).single();
 const {data:intake,error:ie}=await db.from("ms_intakes").select("plan_key,checkout_approved,checkout_key,contract_accepted_at").eq("client_id",user.id).single();
 if(pe||ie||!intake?.checkout_approved||!intake.checkout_key||!intake.contract_accepted_at||p?.stripe_customer_id||p?.stripe_subscription_id)return NextResponse.json({error:"Geen goedgekeurd nieuw abonnement. Neem contact op."},{status:409});
 const plan=PLANS.find(x=>x.key===intake.plan_key&&!x.from);if(!plan)return NextResponse.json({error:"Maatwerk vereist offerte."},{status:400});
 try{const session=await createCheckout({customerEmail:user.email,userId:user.id,planKey:plan.key,name:plan.name,cents:Math.round(plan.price*100),idempotencyKey:"ms-checkout-"+intake.checkout_key});if(!session.url)throw Error();return NextResponse.json({url:session.url});}catch{return NextResponse.json({error:"Checkout niet beschikbaar."},{status:502});}
}
