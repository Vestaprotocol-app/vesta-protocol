"use client";

import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import { REGISTRY_ADDRESS, VESTA_REGISTRY_ABI, VESTA_WALLET_ABI, TOKEN_ADDRESSES } from "@/lib/contracts";
import { AgentWallet, TokenBalance } from "@/types";

export function useAgentWallet() {
  const { address, isConnected } = useAccount();

  // Get the wallet contract address for the connected agent
  const {
    data: walletAddress,
    isLoading: walletLoading,
    refetch: refetchWallet,
  } = useReadContract({
    address:  REGISTRY_ADDRESS,
    abi:      VESTA_REGISTRY_ABI,
    functionName: "getWallet",
    args:     address ? [address] : undefined,
    chainId:  baseSepolia.id,
    query: { enabled: isConnected && !!address },
  });

  const { writeContractAsync, isPending: isRegistering } = useWriteContract();

  async function registerWallet(principalAddress: `0x${string}`) {
    if (!address) throw new Error("No wallet connected");
    return writeContractAsync({
      address:      REGISTRY_ADDRESS,
      abi:          VESTA_REGISTRY_ABI,
      functionName: "registerAgent",
      args:         [address, principalAddress],
      chainId:      baseSepolia.id,
    });
  }

  const isRegistered =
    !!walletAddress &&
    walletAddress !== "0x0000000000000000000000000000000000000000";

  return {
    address,
    walletAddress: isRegistered ? (walletAddress as `0x${string}`) : undefined,
    isConnected,
    isRegistered,
    isRegistering,
    walletLoading,
    registerWallet,
    refetchWallet,
  };
}

export function useTokenBalance(
  walletAddress: `0x${string}` | undefined,
  token: keyof typeof TOKEN_ADDRESSES
) {
  const tokenAddr = TOKEN_ADDRESSES[token];

  const { data: balance, isLoading } = useReadContract({
    address:      walletAddress,
    abi:          VESTA_WALLET_ABI,
    functionName: "getBalance",
    args:         [tokenAddr],
    chainId:      baseSepolia.id,
    query:        { enabled: !!walletAddress },
  });

  return {
    balance: balance ? Number(balance) / (token === "ETH" ? 1e18 : 1e6) : 0,
    isLoading,
  };
}
