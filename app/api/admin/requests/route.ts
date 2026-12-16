import { NextResponse } from "next/server";
import { createAdminClient, verifyAdminToken } from "../../../lib/supabase-admin";

export async function GET(req: Request) {
  if (!(await verifyAdminToken(req))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = createAdminClient();
  const { data, error } = await db
    .from("requests")
    .select("*, profiles(business_name)")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  if (!(await verifyAdminToken(req))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = createAdminClient();
  const { id, status } = await req.json();
  const { error } = await db.from("requests").update({ status }).eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
