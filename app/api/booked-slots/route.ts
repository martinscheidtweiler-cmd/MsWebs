import { NextResponse } from "next/server";
import { createAdminClient } from "../../lib/supabase-admin";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = createAdminClient();

    const { data, error } = await supabase
      .from("appointments")
      .select("appointment_date, appointment_time");

    if (error) throw error;

    const slots = (data || []).map(
      (item: { appointment_date: string; appointment_time: string }) =>
        `${item.appointment_date}_${item.appointment_time.slice(0,5)}`
    );

    return NextResponse.json({ slots });
  } catch {
    return NextResponse.json({ error: "availability_unavailable" }, { status: 503 });
  }
}
