import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

const STRATEGIES = [
  { protocol: "Aave",     token: "USDC", apy: 5.72, tvl: 12400000, available: true },
  { protocol: "Aave",     token: "ETH",  apy: 3.10, tvl: 8200000,  available: true },
  { protocol: "Compound", token: "USDC", apy: 4.85, tvl: 6900000,  available: true },
  { protocol: "Compound", token: "ETH",  apy: 2.31, tvl: 3100000,  available: true },
];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const agentAddress = searchParams.get("agentAddress");

    // Return strategies + positions (if address provided)
    let positions: unknown[] = [];

    if (agentAddress) {
      const supabase = getServiceClient();
      const { data } = await supabase
        .from("transactions")
        .select("*")
        .eq("agent_address", agentAddress.toLowerCase())
        .eq("type", "yield")
        .order("created_at", { ascending: false });

      positions = data ?? [];
    }

    return NextResponse.json({
      strategies: STRATEGIES,
      positions,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { action, protocol, token, amount, agentAddress } = await req.json();

    if (!["deposit", "withdraw"].includes(action)) {
      return NextResponse.json({ error: "action must be deposit or withdraw" }, { status: 400 });
    }

    if (!protocol || !token || !amount || !agentAddress) {
      return NextResponse.json(
        { error: "protocol, token, amount, agentAddress are required" },
        { status: 400 }
      );
    }

    const supabase = getServiceClient();

    const { data, error } = await supabase
      .from("transactions")
      .insert({
        agent_address: agentAddress.toLowerCase(),
        type:          "yield",
        token:         token.toUpperCase(),
        amount:        Number(amount),
        counterparty:  protocol,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({
      transaction: data,
      status:      "submitted",
      message:     `Yield ${action} submitted for ${protocol}.`,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
