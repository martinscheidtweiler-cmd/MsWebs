import {NextRequest,NextResponse} from "next/server";
import {createAdminClient} from "../../lib/supabase-admin";
export const dynamic="force-dynamic";
const TIMES=["07:00","07:30","08:00","08:30","09:00","09:30","18:00","18:30"];
function localParts(date:Date){const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Brussels",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(date);const g=(k:string)=>p.find(x=>x.type===k)?.value||"";return g("year")+"-"+g("month")+"-"+g("day")+" "+g("hour")+":"+g("minute");}
function clean(v:unknown,max:number){return typeof v==="string"?v.trim().slice(0,max):"";}
export async function POST(req:NextRequest){
 try{
 const b=await req.json();const name=clean(b.name,120),email=clean(b.email,254),date=clean(b.appointment_date,10),time=clean(b.appointment_time,5),description=clean(b.description,1500),company=clean(b.company,150),phone=clean(b.phone,60),pkg=clean(b.package,100);
 if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!TIMES.includes(time))return NextResponse.json({error:"invalid_fields"},{status:400});
 const parsed=new Date(date+"T00:00:00Z");if(!Number.isFinite(parsed.getTime())||parsed.toISOString().slice(0,10)!==date)return NextResponse.json({error:"invalid_date"},{status:400});
 const now=Date.now();if(date+" "+time<localParts(new Date(now+86400000))||date>localParts(new Date(now+15*86400000)).slice(0,10))return NextResponse.json({error:"invalid_slot"},{status:400});
 const db=createAdminClient();const {data:existing,error:slotError}=await db.from("appointments").select("id").eq("appointment_date",date).eq("appointment_time",time).maybeSingle();
 if(slotError)return NextResponse.json({error:"availability_unavailable"},{status:503});if(existing)return NextResponse.json({error:"slot_taken"},{status:409});
 const {error}=await db.from("appointments").insert({appointment_date:date,appointment_time:time,package:pkg||null,name,email,phone:phone||null,company:company||null,description:description||null,discuss_in_call:true});
 if(error)return NextResponse.json({error:error.code==="23505"?"slot_taken":"db_error"},{status:error.code==="23505"?409:500});
 // Requests are visible in the admin inbox. Do not send automatic mail without an approved workflow.
 return NextResponse.json({success:true});
 }catch{return NextResponse.json({error:"server_error"},{status:500});}
}
