import cron from 'node-cron';
import { formatUnits, parseUnits } from 'viem';
import { VoidEngine } from '../core/engine';
import { logger } from '../utils/logger';

const FEE_SPLIT = {
  lp: 0.7,       // 70% to liquidity providers
  treasury: 0.2, // 20% to treasury (pays Conway infra costs)
  reserve: 0.1,  // 10% to emergency reserve
};

const FEE_SPLIT_AGENT = {
  lp: 0.8,
  treasury: 0.15,
  reserve: 0.05,
};

export class EpochManager {
  private engine: VoidEngine;
  private currentEpoch: number = 0;
  private epochFeesAccumulated: string = '0';

  constructor(engine: VoidEngine) {
    this.engine = engine;
  }

  async start(): Promise<void> {
    const hours = Number(process.env.EPOCH_DURATION_HOURS || 24);
    logger.info(`Epoch manager started. Epoch duration: ${hours}h`);

    // Run epoch close at specified interval
    cron.schedule(`0 */${hours} * * *`, () => this.closeEpoch());

    // Accumulate fees every minute
    cron.schedule('* * * * *', () => this.accumulateFees());
  }

  private async accumulateFees(): Promise<void> {
    const rows = this.engine.db.prepare(`
      SELECT SUM(CAST(fee_collected AS REAL)) as total
      FROM fee_events
      WHERE timestamp > ? AND distributed = 0
    `).get(Date.now() - 60_000) as { total: number };

    if (rows?.total) {
      const current = BigInt(this.epochFeesAccumulated || '0');
      const added = parseUnits(rows.total.toString(), 6);
      this.epochFeesAccumulated = (current + added).toString();
    }
  }

  private async closeEpoch(): Promise<void> {
    this.currentEpoch++;
    const totalFees = BigInt(this.epochFeesAccumulated || '0');

    if (totalFees === 0n) {
      logger.info(`Epoch ${this.currentEpoch} closed. No fees to distribute.`);
      return;
    }

    logger.info(`Closing epoch ${this.currentEpoch}. Total fees: ${formatUnits(totalFees, 6)} USDC`);

    // Compute splits
    const lpShare = (totalFees * 70n) / 100n;
    const treasuryShare = (totalFees * 20n) / 100n;
    const reserveShare = (totalFees * 10n) / 100n;

    logger.info(`LP share: ${formatUnits(lpShare, 6)} USDC`);
    logger.info(`Treasury share: ${formatUnits(treasuryShare, 6)} USDC`);
    logger.info(`Reserve share: ${formatUnits(reserveShare, 6)} USDC`);

    // Record epoch in DB
    this.engine.db.prepare(`
      INSERT INTO epochs (epoch_number, total_fees, lp_share, treasury_share, reserve_share, closed_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      this.currentEpoch,
      formatUnits(totalFees, 6),
      formatUnits(lpShare, 6),
      formatUnits(treasuryShare, 6),
      formatUnits(reserveShare, 6),
      Date.now(),
    );

    // Mark fees as distributed
    this.engine.db.prepare(
      `UPDATE fee_events SET distributed = 1 WHERE distributed = 0`
    ).run();

    // Reset epoch accumulator
    this.epochFeesAccumulated = '0';

    logger.info(`Epoch ${this.currentEpoch} distribution complete.`);
  }

  getEpochStats() {
    return {
      current_epoch: this.currentEpoch,
      fees_accumulated: formatUnits(BigInt(this.epochFeesAccumulated || '0'), 6),
    };
  }
}
