import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { agentAddress, principalAddress } = await req.json();

    if (!agentAddress || !principalAddress) {
      return NextResponse.json(
        { error: "agentAddress and principalAddress are required" },
        { status: 400 }
      );
    }

    const supabase = getServiceClient();

    // Check if already registered
    const { data: existing } = await supabase
      .from("agent_wallets")
      .select("*")
      .eq("agent_address", agentAddress.toLowerCase())
      .single();

    if (existing) {
      return NextResponse.json({ wallet: existing }, { status: 200 });
    }

    const { data, error } = await supabase
      .from("agent_wallets")
      .insert({
        agent_address:     agentAddress.toLowerCase(),
        principal_address: principalAddress.toLowerCase(),
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ wallet: data }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const address = searchParams.get("address");

    if (!address) {
      return NextResponse.json({ error: "address is required" }, { status: 400 });
    }

    const supabase = getServiceClient();

    const { data: wallet, error: walletErr } = await supabase
      .from("agent_wallets")
      .select("*")
      .eq("agent_address", address.toLowerCase())
      .single();

    if (walletErr) {
      return NextResponse.json({ error: "Wallet not found" }, { status: 404 });
    }

    // Fetch related data
    const [{ data: budgets }, { data: permissions }, { data: transactions }] =
      await Promise.all([
        supabase.from("budgets").select("*").eq("agent_address", address.toLowerCase()),
        supabase.from("permissions").select("*").eq("agent_address", address.toLowerCase()),
        supabase
          .from("transactions")
          .select("*")
          .eq("agent_address", address.toLowerCase())
          .order("created_at", { ascending: false })
          .limit(20),
      ]);

    return NextResponse.json({
      wallet,
      budgets:      budgets ?? [],
      permissions:  permissions ?? [],
      transactions: transactions ?? [],
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
