import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

// ─── GET /api/permissions?agentAddress=0x... ─────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const agentAddress = req.nextUrl.searchParams.get("agentAddress");
    if (!agentAddress) {
      return NextResponse.json({ error: "agentAddress is required" }, { status: 400 });
    }

    const supabase = getServiceClient();
    const { data, error } = await supabase
      .from("permissions")
      .select("*")
      .eq("agent_address", agentAddress)
      .order("created_at", { ascending: true });

    if (error) throw error;

    return NextResponse.json({ permissions: data ?? [] });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// ─── POST /api/permissions — upsert a single permission ──────────────────────
export async function POST(req: NextRequest) {
  try {
    const { agentAddress, action, value, status } = await req.json();

    if (!agentAddress || !action || !status) {
      return NextResponse.json(
        { error: "agentAddress, action, and status are required" },
        { status: 400 }
      );
    }

    if (!["allow", "limit", "deny"].includes(status)) {
      return NextResponse.json(
        { error: "status must be allow | limit | deny" },
        { status: 400 }
      );
    }

    const supabase = getServiceClient();

    const { data, error } = await supabase
      .from("permissions")
      .upsert(
        {
          agent_address: agentAddress,
          action:        action.toUpperCase(),
          value:         value ?? "0",
          status,
        },
        { onConflict: "agent_address,action" }
      )
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ permission: data }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// ─── DELETE /api/permissions — remove a permission ───────────────────────────
export async function DELETE(req: NextRequest) {
  try {
    const { agentAddress, action } = await req.json();

    if (!agentAddress || !action) {
      return NextResponse.json(
        { error: "agentAddress and action are required" },
        { status: 400 }
      );
    }

    const supabase = getServiceClient();
    const { error } = await supabase
      .from("permissions")
      .delete()
      .eq("agent_address", agentAddress)
      .eq("action", action.toUpperCase());

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
