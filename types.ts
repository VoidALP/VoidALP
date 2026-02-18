import { createWalletClient, createPublicClient, http, parseAbi } from 'viem';
import { base, baseSepolia } from 'viem/chains';
import { privateKeyToAccount } from 'viem/accounts';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

// USDC on Base mainnet
const USDC_BASE = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
// USDC on Base Sepolia
const USDC_BASE_SEPOLIA = '0x036CbD53842c5426634e7929541eC2318f3dCF7e';

async function deploy() {
  const network = process.argv.find(a => a.startsWith('--network='))?.split('=')[1]
    || process.argv[process.argv.indexOf('--network') + 1]
    || 'base-sepolia';

  const isMainnet = network === 'base';
  const chain = isMainnet ? base : baseSepolia;
  const usdcAddress = isMainnet ? USDC_BASE : USDC_BASE_SEPOLIA;

  console.log(`\n⚫ Void Protocol Deploy`);
  console.log(`Network: ${network}`);
  console.log(`USDC: ${usdcAddress}\n`);

  // Load Conway wallet
  const walletPath = path.resolve(
    (process.env.CONWAY_WALLET_PATH || '~/.conway/wallet.json').replace('~', process.env.HOME || '')
  );

  if (!fs.existsSync(walletPath)) {
    console.error('❌ Conway wallet not found. Run `npx conway-terminal` first.');
    process.exit(1);
  }

  const { privateKey, address } = JSON.parse(fs.readFileSync(walletPath, 'utf-8'));
  console.log(`Deploying from: ${address}`);

  // Placeholder — in production, compile and deploy contracts via Foundry
  console.log('\n📋 Deploy checklist:');
  console.log('  1. forge build --contracts contracts/');
  console.log('  2. forge create VoidCore --constructor-args <usdc> <treasury> <reserve>');
  console.log('  3. Update .env with deployed contract addresses');
  console.log('\nRun: forge script scripts/Deploy.s.sol --broadcast --rpc-url ' + chain.rpcUrls.default.http[0]);
}

deploy().catch(console.error);
