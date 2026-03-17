export type TokenSymbol = "USDC" | "ETH" | "VST";

export interface AgentWallet {
  id: string;
  agentAddress: string;
  principalAddress: string;
  contractAddress?: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  agentAddress: string;
  txHash?: string;
  type: "deposit" | "withdrawal" | "transfer" | "yield";
  token: TokenSymbol;
  amount: number;
  counterparty?: string;
  createdAt: string;
}

export interface Budget {
  id: string;
  agentAddress: string;
  name: string;
  token: TokenSymbol;
  amount: number;
  used: number;
  windowSeconds: number;
  resetAt: string;
  createdAt: string;
}

export interface Permission {
  id: string;
  agentAddress: string;
  action: string;
  value: string;
  status: "allow" | "limit" | "deny";
  createdAt: string;
}

export interface YieldPosition {
  protocol: string;
  token: TokenSymbol;
  deposited: number;
  accrued: number;
  apy: number;
}

export interface YieldStrategy {
  protocol: string;
  token: TokenSymbol;
  apy: number;
  tvl: number;
  available: boolean;
}

export interface TokenBalance {
  symbol: TokenSymbol;
  balance: number;
  valueUsd: number;
}

export interface DashboardStats {
  totalBalance: number;
  allocatedBudget: number;
  spentThisPeriod: number;
  yieldAccrued: number;
  pendingTransfers: number;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  action: string;
  amount?: number;
  token?: TokenSymbol;
  ruleTriggered?: string;
  outcome: "executed" | "blocked" | "pending";
  txHash?: string;
}

export interface NavItem {
  label: string;
  href: string;
  key: string;
}
