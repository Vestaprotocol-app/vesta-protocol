"use client";

import { useAccount, useWriteContract, useReadContract } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import { BUDGET_ADDRESS, VESTA_BUDGET_ABI, TOKEN_ADDRESSES } from "@/lib/contracts";

export function useBudget() {
  const { address } = useAccount();
  const { writeContractAsync, isPending } = useWriteContract();

  // Get all budget IDs for the connected agent
  const { data: budgetIds, refetch: refetchBudgets } = useReadContract({
    address:      BUDGET_ADDRESS,
    abi:          VESTA_BUDGET_ABI,
    functionName: "getAgentBudgets",
    args:         address ? [address] : undefined,
    chainId:      baseSepolia.id,
    query:        { enabled: !!address },
  });

  async function createBudget(params: {
    name:          string;
    token:         keyof typeof TOKEN_ADDRESSES;
    amount:        bigint;
    windowSeconds: bigint;
  }) {
    if (!address) throw new Error("No wallet connected");
    return writeContractAsync({
      address:      BUDGET_ADDRESS,
      abi:          VESTA_BUDGET_ABI,
      functionName: "createBudget",
      args:         [address, params.name, TOKEN_ADDRESSES[params.token], params.amount, params.windowSeconds],
      chainId:      baseSepolia.id,
    });
  }

  async function resetBudget(budgetId: bigint) {
    return writeContractAsync({
      address:      BUDGET_ADDRESS,
      abi:          VESTA_BUDGET_ABI,
      functionName: "resetBudget",
      args:         [budgetId],
      chainId:      baseSepolia.id,
    });
  }

  return {
    budgetIds: (budgetIds as bigint[] | undefined) ?? [],
    isPending,
    createBudget,
    resetBudget,
    refetchBudgets,
  };
}
