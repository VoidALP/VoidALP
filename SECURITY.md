import express from 'express';
import type { VoidEngine } from './engine';
import { logger } from '../utils/logger';

export function createServer(engine: VoidEngine) {
  const app = express();
  app.use(express.json());

  // Request logging
  app.use((req, _res, next) => {
    logger.info(`${req.method} ${req.path}`);
    next();
  });

  // ── Health ──────────────────────────────────────────────
  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      protocol: 'void',
      survival_tier: engine.survivalTier,
      pools: engine.pools.size,
      timestamp: Date.now(),
    });
  });

  // ── Pools ──────────────────────────────────────────────
  app.get('/pools', (_req, res) => {
    const pools = Array.from(engine.pools.values());
    res.json({ pools, count: pools.length });
  });

  app.get('/pools/:token', async (req, res) => {
    try {
      const stats = await engine.getPoolStats(req.params.token);
      res.json(stats);
    } catch (err: any) {
      res.status(404).json({ error: err.message });
    }
  });

  // ── Liquidity ──────────────────────────────────────────
  app.post('/liquidity/deposit', async (req, res) => {
    const { token, provider, amount } = req.body;
    if (!token || !provider || !amount) {
      return res.status(400).json({ error: 'token, provider, and amount required' });
    }
    try {
      await engine.depositLiquidity(token, provider, amount);
      res.json({ success: true, message: `Deposited ${amount} USDC into pool` });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // ── Swap ───────────────────────────────────────────────
  app.post('/swap', async (req, res) => {
    const { tokenIn, tokenOut, amountIn, isAgentTrade } = req.body;
    if (!tokenIn || !tokenOut || !amountIn) {
      return res.status(400).json({ error: 'tokenIn, tokenOut, amountIn required' });
    }
    try {
      const fee = await engine.collectFee(tokenIn, tokenOut, amountIn, !!isAgentTrade);
      res.json({ success: true, fee_collected: fee, survival_tier: engine.survivalTier });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // ── Register Pool ──────────────────────────────────────
  app.post('/pools/register', async (req, res) => {
    const { tokenAddress, tokenSymbol } = req.body;
    if (!tokenAddress || !tokenSymbol) {
      return res.status(400).json({ error: 'tokenAddress and tokenSymbol required' });
    }
    try {
      const pool = await engine.registerPool(tokenAddress, tokenSymbol);
      res.json({ success: true, pool });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  return app;
}
