import dotenv from 'dotenv';
dotenv.config();

import { VoidEngine } from './core/engine';
import { createServer } from './core/server';
import { ConwayClient } from './agents/conway-client';
import { SurvivalMonitor } from './core/survival';
import { EpochManager } from './fees/epoch-manager';
import { logger } from './utils/logger';

async function main() {
  logger.info('⚫ Void Protocol starting...');

  // Initialize Conway identity (wallet + API key)
  const conway = new ConwayClient();
  await conway.init();
  logger.info(`Conway identity: ${conway.address}`);

  // Initialize protocol engine
  const engine = new VoidEngine();
  await engine.init();

  // Start epoch manager (fee collection + distribution)
  const epochs = new EpochManager(engine);
  await epochs.start();

  // Start survival monitor
  const survival = new SurvivalMonitor(conway, engine);
  await survival.start();

  // Start REST API server
  const server = createServer(engine);
  const port = process.env.PORT || 3000;
  server.listen(port, () => {
    logger.info(`Void Protocol API running on port ${port}`);
  });

  // Graceful shutdown
  process.on('SIGTERM', async () => {
    logger.info('Shutting down Void Protocol...');
    await engine.shutdown();
    process.exit(0);
  });

  logger.info('⚫ Void Protocol is live. Liquidity has no place to hide.');
}

main().catch((err) => {
  logger.error('Fatal error during startup:', err);
  process.exit(1);
});
