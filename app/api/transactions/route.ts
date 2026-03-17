import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

// ─── GET /api/transactions?agentAddress=0x...&limit=50&type=transfer ─────────
export async function GET(req: NextRequest) {
  try {
    const agentAddress = req.nextUrl.searchParams.get("agentAddress");
    const type         = req.nextUrl.searchParams.get("type");
    const limitParam   = req.nextUrl.searchParams.get("limit");
    const limit        = limitParam ? Math.min(parseInt(limitParam, 10), 200) : 50;

    if (!agentAddress) {
      return NextResponse.json({ error: "agentAddress is required" }, { status: 400 });
    }

    const supabase = getServiceClient();

    let query = supabase
      .from("transactions")
      .select("*")
      .eq("agent_address", agentAddress)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (type && ["deposit", "withdrawal", "transfer", "yield"].includes(type)) {
      query = query.eq("type", type);
    }

    const { data, error } = await query;
    if (error) throw error;

    return NextResponse.json({ transactions: data ?? [] });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// ─── POST /api/transactions — record a new transaction ───────────────────────
export async function POST(req: NextRequest) {
  try {
    const { agentAddress, txHash, type, token, amount, counterparty } =
      await req.json();

    if (!agentAddress || !type || !token || amount == null) {
      return NextResponse.json(
        { error: "agentAddress, type, token, and amount are required" },
        { status: 400 }
      );
    }

    if (!["deposit", "withdrawal", "transfer", "yield"].includes(type)) {
      return NextResponse.json(
        { error: "type must be deposit | withdrawal | transfer | yield" },
        { status: 400 }
      );
    }

    const supabase = getServiceClient();

    const { data, error } = await supabase
      .from("transactions")
      .insert({
        agent_address: agentAddress,
        tx_hash:       txHash ?? null,
        type,
        token,
        amount,
        counterparty:  counterparty ?? null,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ transaction: data }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
