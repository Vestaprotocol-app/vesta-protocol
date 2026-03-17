import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

// ─── GET /api/audit?agentAddress=0x...&limit=50&outcome=executed ─────────────
export async function GET(req: NextRequest) {
  try {
    const agentAddress = req.nextUrl.searchParams.get("agentAddress");
    const outcome      = req.nextUrl.searchParams.get("outcome");
    const limitParam   = req.nextUrl.searchParams.get("limit");
    const limit        = limitParam ? Math.min(parseInt(limitParam, 10), 200) : 50;

    if (!agentAddress) {
      return NextResponse.json({ error: "agentAddress is required" }, { status: 400 });
    }

    const supabase = getServiceClient();

    let query = supabase
      .from("audit_log")
      .select("*")
      .eq("agent_address", agentAddress)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (outcome && ["executed", "blocked", "pending"].includes(outcome)) {
      query = query.eq("outcome", outcome);
    }

    const { data, error } = await query;
    if (error) throw error;

    return NextResponse.json({ entries: data ?? [] });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// ─── POST /api/audit — append an audit entry ─────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { agentAddress, action, amount, token, ruleTriggered, outcome, txHash } =
      await req.json();

    if (!agentAddress || !action || !outcome) {
      return NextResponse.json(
        { error: "agentAddress, action, and outcome are required" },
        { status: 400 }
      );
    }

    if (!["executed", "blocked", "pending"].includes(outcome)) {
      return NextResponse.json(
        { error: "outcome must be executed | blocked | pending" },
        { status: 400 }
      );
    }

    const supabase = getServiceClient();

    const { data, error } = await supabase
      .from("audit_log")
      .insert({
        agent_address:  agentAddress,
        action,
        amount:         amount ?? null,
        token:          token ?? null,
        rule_triggered: ruleTriggered ?? null,
        outcome,
        tx_hash:        txHash ?? null,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ entry: data }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
