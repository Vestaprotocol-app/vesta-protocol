"use client";

import { useAccount, useWriteContract } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import { VESTA_WALLET_ABI, TOKEN_ADDRESSES } from "@/lib/contracts";
import { useAgentWallet } from "./useAgentWallet";

export function useTransfers() {
  const { address } = useAccount();
  const { walletAddress } = useAgentWallet();
  const { writeContractAsync, isPending, data: txHash } = useWriteContract();

  async function sendTransfer(params: {
    toAgentWallet: `0x${string}`;
    token:         keyof typeof TOKEN_ADDRESSES;
    amount:        bigint;
  }) {
    if (!walletAddress) throw new Error("No agent wallet registered");

    return writeContractAsync({
      address:      walletAddress,
      abi:          VESTA_WALLET_ABI,
      functionName: "transfer",
      args:         [params.toAgentWallet, TOKEN_ADDRESSES[params.token], params.amount],
      chainId:      baseSepolia.id,
    });
  }

  async function deposit(token: keyof typeof TOKEN_ADDRESSES, amount: bigint) {
    if (!walletAddress) throw new Error("No agent wallet registered");

    return writeContractAsync({
      address:      walletAddress,
      abi:          VESTA_WALLET_ABI,
      functionName: "deposit",
      args:         [TOKEN_ADDRESSES[token], amount],
      chainId:      baseSepolia.id,
    });
  }

  return {
    walletAddress,
    isPending,
    txHash,
    sendTransfer,
    deposit,
  };
}
