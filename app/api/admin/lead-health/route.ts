import { NextRequest, NextResponse } from "next/server";
import { validateAdminSession } from "@/lib/admin-auth";
import { hasSupabaseConfig } from "@/lib/supabase-config";
import { getLeadDeliveryReadiness } from "@/lib/google-leads";

// Read-only operator check of the deployed runtime's lead configuration.
// It reports booleans only and never contacts Google or sends any message.
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const token = request.cookies.get("admin_session")?.value;
  if (!token || !hasSupabaseConfig(true))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await validateAdminSession(token)))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(
    {
      systemOfRecord: "google-sheets",
      leadDelivery: getLeadDeliveryReadiness(),
      checkedAt: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
