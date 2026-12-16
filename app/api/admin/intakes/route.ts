import {NextResponse} from "next/server";
import {createAdminClient,verifyAdminToken} from "../../../lib/supabase-admin";
export async function GET(req:Request){if(!(await verifyAdminToken(req)))return NextResponse.json({error:"Unauthorized"},{status:401});const {data,error}=await createAdminClient().from("ms_intakes").select("client_id,business_name,contact_person,plan_key,brief,terms_accepted_at,checkout_approved").order("terms_accepted_at",{ascending:false});return NextResponse.json(error?{error:"Unavailable"}:data,{status:error?500:200});}
