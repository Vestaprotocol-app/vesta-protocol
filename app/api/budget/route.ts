import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { agentAddress, name, token, amount, windowSeconds } = await req.json();

    if (!agentAddress || !name || !token || !amount || !windowSeconds) {
      return NextResponse.json(
        { error: "agentAddress, name, token, amount, windowSeconds are required" },
        { status: 400 }
      );
    }

    const supabase = getServiceClient();

    const resetAt = new Date(
      Date.now() + Number(windowSeconds) * 1000
    ).toISOString();

    const { data, error } = await supabase
      .from("budgets")
      .insert({
        agent_address:  agentAddress.toLowerCase(),
        name:           name,
        token:          token.toUpperCase(),
        amount:         Number(amount),
        used:           0,
        window_seconds: Number(windowSeconds),
        reset_at:       resetAt,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ budget: data }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const agentAddress = searchParams.get("agentAddress");

    if (!agentAddress) {
      return NextResponse.json({ error: "agentAddress is required" }, { status: 400 });
    }

    const supabase = getServiceClient();

    const { data, error } = await supabase
      .from("budgets")
      .select("*")
      .eq("agent_address", agentAddress.toLowerCase())
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ budgets: data ?? [] });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
