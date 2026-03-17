export const REGISTRY_ADDRESS = (process.env.NEXT_PUBLIC_REGISTRY_ADDRESS || "0x0000000000000000000000000000000000000000") as `0x${string}`;
export const BUDGET_ADDRESS = (process.env.NEXT_PUBLIC_BUDGET_ADDRESS || "0x0000000000000000000000000000000000000000") as `0x${string}`;

export const VESTA_REGISTRY_ABI = [
  {
    name: "registerAgent",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "agentAddress", type: "address" },
      { name: "principalAddress", type: "address" },
    ],
    outputs: [{ name: "walletAddress", type: "address" }],
  },
  {
    name: "deregisterAgent",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [{ name: "agentAddress", type: "address" }],
    outputs: [],
  },
  {
    name: "getWallet",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "agentAddress", type: "address" }],
    outputs: [{ name: "walletAddress", type: "address" }],
  },
  {
    name: "AgentRegistered",
    type: "event",
    inputs: [
      { name: "agentAddress", type: "address", indexed: true },
      { name: "principalAddress", type: "address", indexed: true },
      { name: "walletAddress", type: "address", indexed: false },
    ],
  },
  {
    name: "AgentDeregistered",
    type: "event",
    inputs: [{ name: "agentAddress", type: "address", indexed: true }],
  },
] as const;

export const VESTA_WALLET_ABI = [
  {
    name: "deposit",
    type: "function",
    stateMutability: "payable",
    inputs: [
      { name: "token", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
  {
    name: "withdraw",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "token", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
  {
    name: "transfer",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "toAgent", type: "address" },
      { name: "token", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
  {
    name: "setPermission",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "action", type: "bytes32" },
      { name: "value", type: "uint256" },
      { name: "allow", type: "bool" },
    ],
    outputs: [],
  },
  {
    name: "getBalance",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "token", type: "address" }],
    outputs: [{ name: "balance", type: "uint256" }],
  },
  {
    name: "Deposit",
    type: "event",
    inputs: [
      { name: "token", type: "address", indexed: true },
      { name: "amount", type: "uint256", indexed: false },
    ],
  },
  {
    name: "Withdrawal",
    type: "event",
    inputs: [
      { name: "token", type: "address", indexed: true },
      { name: "amount", type: "uint256", indexed: false },
    ],
  },
  {
    name: "Transfer",
    type: "event",
    inputs: [
      { name: "toAgent", type: "address", indexed: true },
      { name: "token", type: "address", indexed: true },
      { name: "amount", type: "uint256", indexed: false },
    ],
  },
  {
    name: "PermissionSet",
    type: "event",
    inputs: [
      { name: "action", type: "bytes32", indexed: true },
      { name: "value", type: "uint256", indexed: false },
      { name: "allow", type: "bool", indexed: false },
    ],
  },
] as const;

export const VESTA_BUDGET_ABI = [
  {
    name: "createBudget",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "name", type: "string" },
      { name: "token", type: "address" },
      { name: "amount", type: "uint256" },
      { name: "windowSeconds", type: "uint256" },
    ],
    outputs: [{ name: "budgetId", type: "uint256" }],
  },
  {
    name: "checkBudget",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "agent", type: "address" },
      { name: "token", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ name: "allowed", type: "bool" }],
  },
  {
    name: "getUsage",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "budgetId", type: "uint256" }],
    outputs: [
      { name: "used", type: "uint256" },
      { name: "total", type: "uint256" },
    ],
  },
  {
    name: "resetBudget",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [{ name: "budgetId", type: "uint256" }],
    outputs: [],
  },
  {
    name: "BudgetCreated",
    type: "event",
    inputs: [
      { name: "budgetId", type: "uint256", indexed: true },
      { name: "agent", type: "address", indexed: true },
      { name: "token", type: "address", indexed: false },
      { name: "amount", type: "uint256", indexed: false },
    ],
  },
  {
    name: "BudgetExceeded",
    type: "event",
    inputs: [
      { name: "budgetId", type: "uint256", indexed: true },
      { name: "requested", type: "uint256", indexed: false },
    ],
  },
  {
    name: "BudgetReset",
    type: "event",
    inputs: [{ name: "budgetId", type: "uint256", indexed: true }],
  },
] as const;

// Token addresses on Base Sepolia
export const TOKEN_ADDRESSES: Record<string, `0x${string}`> = {
  USDC: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
  ETH:  "0x0000000000000000000000000000000000000000", // native
  VST:  "0x0000000000000000000000000000000000000000", // TBA
};
