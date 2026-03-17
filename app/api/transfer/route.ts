import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { from, to, token, amount } = await req.json();

    if (!from || !to || !token || amount === undefined) {
      return NextResponse.json(
        { error: "from, to, token, and amount are required" },
        { status: 400 }
      );
    }

    if (isNaN(Number(amount)) || Number(amount) <= 0) {
      return NextResponse.json({ error: "amount must be a positive number" }, { status: 400 });
    }

    const supabase = getServiceClient();

    // Verify both wallets exist
    const [{ data: fromWallet }, { data: toWallet }] = await Promise.all([
      supabase.from("agent_wallets").select("id").eq("agent_address", from.toLowerCase()).single(),
      supabase.from("agent_wallets").select("id").eq("agent_address", to.toLowerCase()).single(),
    ]);

    if (!fromWallet) {
      return NextResponse.json({ error: "Sender wallet not found" }, { status: 404 });
    }
    if (!toWallet) {
      return NextResponse.json({ error: "Recipient wallet not found" }, { status: 404 });
    }

    // Record the transfer transaction
    const { data: tx, error: txErr } = await supabase
      .from("transactions")
      .insert({
        agent_address: from.toLowerCase(),
        type:          "transfer",
        token:         token.toUpperCase(),
        amount:        Number(amount),
        counterparty:  to.toLowerCase(),
      })
      .select()
      .single();

    if (txErr) throw txErr;

    return NextResponse.json({
      transaction: tx,
      status:      "submitted",
      message:     "Transfer submitted. Execute on-chain via VestaWallet.transfer().",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
