import {NextResponse} from "next/server";
import {createAdminClient,verifyAdminToken} from "../../../lib/supabase-admin";
export async function GET(req:Request){if(!(await verifyAdminToken(req)))return NextResponse.json({error:"Unauthorized"},{status:401});const {data,error}=await createAdminClient().from("appointments").select("id,appointment_date,appointment_time,name,email,company,description,package").order("appointment_date",{ascending:false}).order("appointment_time",{ascending:true});return NextResponse.json(error?{error:"Afspraken niet beschikbaar"}:data,{status:error?500:200});}
