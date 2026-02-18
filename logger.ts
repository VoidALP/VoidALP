/**
 * Void Protocol — Simulation Script
 *
 * Simulates 30 days of protocol operation:
 * - 5 agent token pools
 * - Random trades every hour
 * - Epoch closes every 24h
 * - Fee distribution to LPs
 */

import dotenv from 'dotenv';
dotenv.config();

process.env.DB_PATH = './data/simulation.db';

import { VoidEngine } from '../src/core/engine';
import { EpochManager } from '../src/fees/epoch-manager';
import fs from 'fs';

const AGENT_TOKENS = [
  { address: '0xAGNT001', symbol: 'AGNT' },
  { address: '0xAGNT002', symbol: 'VRTL' },
  { address: '0xAGNT003', symbol: 'LOOP' },
  { address: '0xAGNT004', symbol: 'AUTN' },
  { address: '0xAGNT005', symbol: 'VOID' },
];

const LPS = ['0xLP_ALPHA', '0xLP_BETA', '0xLP_GAMMA'];

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

async function simulate() {
  console.log('⚫ Void Protocol Simulation — 30 Days\n');

  if (fs.existsSync('./data/simulation.db')) fs.unlinkSync('./data/simulation.db');

  const engine = new VoidEngine();
  await engine.init();

  // Register pools
  for (const token of AGENT_TOKENS) {
    await engine.registerPool(token.address, token.symbol);
    console.log(`✓ Pool registered: ${token.symbol}`);
  }

  // Seed liquidity
  for (const lp of LPS) {
    for (const token of AGENT_TOKENS) {
      const amount = randomBetween(500, 5000).toFixed(6);
      await engine.depositLiquidity(token.address, lp, amount);
    }
  }
  console.log('\n✓ Liquidity seeded\n');

  // Simulate 30 days
  let totalFees = 0;
  let totalTrades = 0;

  for (let day = 1; day <= 30; day++) {
    let dayFees = 0;

    // ~100 trades per day
    const trades = Math.floor(randomBetween(50, 150));
    for (let i = 0; i < trades; i++) {
      const tokenIn = AGENT_TOKENS[Math.floor(Math.random() * AGENT_TOKENS.length)];
      const tokenOut = AGENT_TOKENS[Math.floor(Math.random() * AGENT_TOKENS.length)];
      const amount = randomBetween(10, 10000).toFixed(6);
      const isAgent = Math.random() > 0.6;

      const fee = await engine.collectFee(tokenIn.address, tokenOut.address, amount, isAgent);
      dayFees += Number(fee);
      totalTrades++;
    }

    totalFees += dayFees;
    console.log(`Day ${day.toString().padStart(2, '0')}: ${trades} trades, ${dayFees.toFixed(4)} USDC fees`);
  }

  console.log('\n─────────────────────────────────');
  console.log(`Total trades:  ${totalTrades}`);
  console.log(`Total fees:    ${totalFees.toFixed(4)} USDC`);
  console.log(`LP share:      ${(totalFees * 0.7).toFixed(4)} USDC (70%)`);
  console.log(`Treasury:      ${(totalFees * 0.2).toFixed(4)} USDC (20%)`);
  console.log(`Reserve:       ${(totalFees * 0.1).toFixed(4)} USDC (10%)`);
  console.log('─────────────────────────────────\n');

  // Check if protocol survives (treasury > operational costs)
  const monthlyCosts = 50; // ~$50/month Conway Cloud estimate
  const treasuryRevenue = totalFees * 0.2;
  const profitable = treasuryRevenue > monthlyCosts;

  console.log(`Monthly infra costs: ~$${monthlyCosts} USDC`);
  console.log(`Treasury revenue:     $${treasuryRevenue.toFixed(2)} USDC`);
  console.log(`Protocol survival:    ${profitable ? '✅ SUSTAINABLE' : '⚠️  NEEDS MORE VOLUME'}`);

  await engine.shutdown();
}

simulate().catch(console.error);
