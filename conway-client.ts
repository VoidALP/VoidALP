export type SurvivalTier = 'active' | 'lean' | 'critical' | 'void';

export interface Pool {
  token_address: string;
  token_symbol: string;
  total_liquidity_usdc: string;
  total_fees_collected: string;
  active: number;
  created_at: number;
}

export interface PoolStats {
  token_address: string;
  token_symbol: string;
  total_liquidity_usdc: string;
  total_fees_collected: string;
  active: boolean;
}

export interface LiquidityPosition {
  id?: number;
  provider_address: string;
  token_address: string;
  amount_usdc: string;
  deposited_at: number;
}

export interface FeeEvent {
  id?: number;
  token_in: string;
  token_out: string;
  amount_in: string;
  fee_collected: string;
  fee_rate: number;
  is_agent_trade: number;
  distributed: number;
  timestamp: number;
}

export interface Epoch {
  epoch_number: number;
  total_fees: string;
  lp_share: string;
  treasury_share: string;
  reserve_share: string;
  closed_at: number;
}
