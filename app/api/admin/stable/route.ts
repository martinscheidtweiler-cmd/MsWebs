import {NextResponse} from "next/server";
import {createClient} from "@supabase/supabase-js";
import {verifyAdminToken} from "../../../lib/supabase-admin";
import {APP_WIDGETS} from "../../../lib/studio-widgets";
const keys=APP_WIDGETS.filter(w=>w.id!=="horses").map(w=>w.id);
const roles=["owner","manager","staff","viewer"];
const uuid=(x:unknown):x is string=>typeof x==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x);
const reply=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{"Cache-Control":"no-store"}});
function db(){const url=process.env.NEXT_PUBLIC_MS_STABLE_SUPABASE_URL,key=process.env.MS_STABLE_SERVICE_ROLE_KEY;if(process.env.MS_STABLE_ADMIN_ENABLED!=="true"||!url||!key)return null;return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});}
export async function GET(req:Request){if(!await verifyAdminToken(req))return reply({error:"Geen toegang."},403);const client=db();if(!client)return reply({error:"MS Stable-database nog niet geactiveerd."},503);try{const {data,error}=await client.from("ms_app_companies").select("id,name,ms_app_modules(module_key),ms_app_members(user_id,role)").order("name").limit(200);if(error)throw error;return reply({companies:data});}catch{return reply({error:"Bedrijfsgegevens niet beschikbaar."},503);}}
export async function POST(req:Request){if(!await verifyAdminToken(req))return reply({error:"Geen toegang."},403);const client=db();if(!client)return reply({error:"MS Stable-database nog niet geactiveerd."},503);try{const body=await req.json();if(body.action==="create"){const name=typeof body.name==="string"?body.name.trim():"";if(!name||name.length>160)return reply({error:"Ongeldige bedrijfsnaam."},400);const {data,error}=await client.from("ms_app_companies").insert({name}).select("id").single();if(error)throw error;return reply({id:data.id});}
if(!uuid(body.company_id))return reply({error:"Ongeldig bedrijf."},400);
if(body.action==="module"){if(!keys.includes(body.module_key)||typeof body.enabled!=="boolean")return reply({error:"Ongeldige widget."},400);const result=body.enabled?await client.from("ms_app_modules").upsert({company_id:body.company_id,module_key:body.module_key},{onConflict:"company_id,module_key"}):await client.from("ms_app_modules").delete().eq("company_id",body.company_id).eq("module_key",body.module_key);if(result.error)throw result.error;return reply({ok:true});}
if(body.action==="member"){if(!uuid(body.user_id)||!roles.includes(body.role))return reply({error:"Ongeldige gebruiker of rol."},400);const {data,error}=await client.auth.admin.getUserById(body.user_id);if(error||!data.user||!data.user.email_confirmed_at)return reply({error:"Geen bevestigd MS Stable-account met deze UUID."},400);const r=await client.from("ms_app_members").upsert({company_id:body.company_id,user_id:body.user_id,role:body.role},{onConflict:"company_id,user_id"});if(r.error)throw r.error;return reply({ok:true});}
if(body.action==="revoke"){if(!uuid(body.user_id))return reply({error:"Ongeldige gebruiker."},400);const r=await client.from("ms_app_members").delete().eq("company_id",body.company_id).eq("user_id",body.user_id);if(r.error)throw r.error;return reply({ok:true});}
return reply({error:"Onbekende actie."},400);
}catch{return reply({error:"Wijziging niet opgeslagen. Controleer de configuratie."},500);}}
