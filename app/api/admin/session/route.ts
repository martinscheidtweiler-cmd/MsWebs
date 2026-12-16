import {NextResponse} from "next/server";
import {verifyAdminToken} from "../../../lib/supabase-admin";
export const dynamic="force-dynamic";
export async function GET(req:Request){return NextResponse.json({authorized:await verifyAdminToken(req)},{headers:{"Cache-Control":"no-store"}});}
