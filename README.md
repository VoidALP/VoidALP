import { createPublicClient, createWalletClient, http, parseUnits, formatUnits } from 'viem';
import { base } from 'viem/chains';
import { Database } from 'better-sqlite3';
import { initDatabase } from '../utils/database';
import { logger } from '../utils/logger';
import type { Pool, PoolStats, SurvivalTier } from '../utils/types';

export class VoidEngine {
  public client: ReturnType<typeof createPublicClient>;
  public db: Database;
  public pools: Map<string, Pool> = new Map();
  public survivalTier: SurvivalTier = 'active';

  constructor() {
    this.client = createPublicClient({
      chain: base,
      transport: http(process.env.BASE_RPC_URL || 'https://mainnet.base.org'),
    });
    this.db = initDatabase(process.env.DB_PATH || './data/void.db');
  }

  async init(): Promise<void> {
    logger.info('Initializing Void Engine...');
    await this.loadPools();
    logger.info(`Loaded ${this.pools.size} pools`);
  }

  async loadPools(): Promise<void> {
    const rows = this.db.prepare('SELECT * FROM pools WHERE active = 1').all() as Pool[];
    for (const pool of rows) {
      this.pools.set(pool.token_address, pool);
    }
  }

  async registerPool(tokenAddress: string, tokenSymbol: string): Promise<Pool> {
    logger.info(`Registering new pool: ${tokenSymbol} (${tokenAddress})`);
    const pool: Pool = {
      token_address: tokenAddress,
      token_symbol: tokenSymbol,
      total_liquidity_usdc: '0',
      total_fees_collected: '0',
      active: 1,
      created_at: Date.now(),
    };
    this.db.prepare(`
      INSERT OR REPLACE INTO pools 
      (token_address, token_symbol, total_liquidity_usdc, total_fees_collected, active, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      pool.token_address,
      pool.token_symbol,
      pool.total_liquidity_usdc,
      pool.total_fees_collected,
      pool.active,
      pool.created_at,
    );
    this.pools.set(tokenAddress, pool);
    return pool;
  }

  async depositLiquidity(
    tokenAddress: string,
    providerAddress: string,
    amountUsdc: string,
  ): Promise<void> {
    const pool = this.pools.get(tokenAddress);
    if (!pool) throw new Error(`Pool not found: ${tokenAddress}`);

    const current = BigInt(pool.total_liquidity_usdc || '0');
    const added = parseUnits(amountUsdc, 6);
    pool.total_liquidity_usdc = (current + added).toString();

    this.db.prepare(`
      UPDATE pools SET total_liquidity_usdc = ? WHERE token_address = ?
    `).run(pool.total_liquidity_usdc, tokenAddress);

    this.db.prepare(`
      INSERT INTO liquidity_positions (provider_address, token_address, amount_usdc, deposited_at)
      VALUES (?, ?, ?, ?)
    `).run(providerAddress, tokenAddress, amountUsdc, Date.now());

    logger.info(`Deposited ${amountUsdc} USDC into ${pool.token_symbol} pool`);
  }

  async collectFee(
    tokenIn: string,
    tokenOut: string,
    amountIn: string,
    isAgentTrade: boolean,
  ): Promise<string> {
    const feeRate = isAgentTrade
      ? Number(process.env.FEE_RATE_AGENT_TO_AGENT || 10)
      : Number(process.env.FEE_RATE_DEFAULT || 30);

    const amount = parseUnits(amountIn, 6);
    const fee = (amount * BigInt(feeRate)) / BigInt(10000);
    const feeUsdc = formatUnits(fee, 6);

    this.db.prepare(`
      INSERT INTO fee_events (token_in, token_out, amount_in, fee_collected, fee_rate, is_agent_trade, timestamp)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(tokenIn, tokenOut, amountIn, feeUsdc, feeRate, isAgentTrade ? 1 : 0, Date.now());

    logger.info(`Fee collected: ${feeUsdc} USDC (${feeRate / 100}%)`);
    return feeUsdc;
  }

  async getPoolStats(tokenAddress: string): Promise<PoolStats> {
    const pool = this.pools.get(tokenAddress);
    if (!pool) throw new Error(`Pool not found: ${tokenAddress}`);

    const feesRow = this.db.prepare(`
      SELECT SUM(CAST(fee_collected AS REAL)) as total
      FROM fee_events WHERE token_in = ? OR token_out = ?
    `).get(tokenAddress, tokenAddress) as { total: number };

    return {
      token_address: pool.token_address,
      token_symbol: pool.token_symbol,
      total_liquidity_usdc: pool.total_liquidity_usdc,
      total_fees_collected: feesRow?.total?.toString() || '0',
      active: pool.active === 1,
    };
  }

  setSurvivalTier(tier: SurvivalTier): void {
    this.survivalTier = tier;
    logger.warn(`Survival tier changed to: ${tier.toUpperCase()}`);
  }

  async shutdown(): Promise<void> {
    logger.info('Void Engine shutting down gracefully...');
    this.db.close();
  }
}
