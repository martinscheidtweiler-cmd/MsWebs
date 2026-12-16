import {NextResponse} from "next/server";
import {createAdminClient,verifiedUser} from "../../lib/supabase-admin";
import {PLANS} from "../../lib/public-pricing";
export const dynamic="force-dynamic";
export async function GET(){return NextResponse.json({enabled:process.env.MS_SELF_SERVICE_ENABLED==="true"},{headers:{"Cache-Control":"no-store"}});}
export async function POST(req:Request){
 if(process.env.MS_SELF_SERVICE_ENABLED!=="true")return NextResponse.json({error:"Registratie nog niet actief"},{status:503});
 const user=await verifiedUser(req);if(!user||!user.email_confirmed_at)return NextResponse.json({error:"Bevestig je e-mailadres en log in"},{status:401});
 const b=await req.json();const plan=PLANS.find(p=>p.key===b.plan);const business=typeof b.business==="string"?b.business.trim().slice(0,150):"";const name=typeof b.name==="string"?b.name.trim().slice(0,120):"";const brief=typeof b.brief==="string"?b.brief.trim().slice(0,4000):"";
 if(!plan||!business||!name||!brief||b.terms!==true)return NextResponse.json({error:"Vul alle verplichte velden in"},{status:400});
 const db=createAdminClient();const {data:p,error:pe}=await db.from("profiles").select("id,stripe_subscription_id").eq("id",user.id).maybeSingle();if(pe||!p)return NextResponse.json({error:"Profiel niet beschikbaar"},{status:503});
 if(p.stripe_subscription_id)return NextResponse.json({error:"Gebruik je bestaande project"},{status:409});
 const {data:existing,error:ee}=await db.from("ms_intakes").select("client_id").eq("client_id",user.id).maybeSingle();if(ee)return NextResponse.json({error:"Intake niet beschikbaar"},{status:503});if(existing)return NextResponse.json({error:"Je intake is al ontvangen. Gebruik Wijzigingen voor aanvullingen."},{status:409});
 const {error}=await db.from("ms_intakes").insert({client_id:user.id,plan_key:plan.key,business_name:business,contact_person:name,brief,terms_accepted_at:new Date().toISOString()});
 if(error)return NextResponse.json({error:"Intake niet opgeslagen"},{status:500});
 return NextResponse.json({ok:true});
}
