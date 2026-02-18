import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

export function initDatabase(dbPath: string): Database.Database {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS pools (
      token_address TEXT PRIMARY KEY,
      token_symbol TEXT NOT NULL,
      total_liquidity_usdc TEXT DEFAULT '0',
      total_fees_collected TEXT DEFAULT '0',
      active INTEGER DEFAULT 1,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS liquidity_positions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      provider_address TEXT NOT NULL,
      token_address TEXT NOT NULL,
      amount_usdc TEXT NOT NULL,
      deposited_at INTEGER NOT NULL,
      FOREIGN KEY (token_address) REFERENCES pools(token_address)
    );

    CREATE TABLE IF NOT EXISTS fee_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      token_in TEXT NOT NULL,
      token_out TEXT NOT NULL,
      amount_in TEXT NOT NULL,
      fee_collected TEXT NOT NULL,
      fee_rate INTEGER NOT NULL,
      is_agent_trade INTEGER DEFAULT 0,
      distributed INTEGER DEFAULT 0,
      timestamp INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS epochs (
      epoch_number INTEGER PRIMARY KEY,
      total_fees TEXT NOT NULL,
      lp_share TEXT NOT NULL,
      treasury_share TEXT NOT NULL,
      reserve_share TEXT NOT NULL,
      closed_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_fee_events_timestamp ON fee_events(timestamp);
    CREATE INDEX IF NOT EXISTS idx_fee_events_distributed ON fee_events(distributed);
    CREATE INDEX IF NOT EXISTS idx_positions_provider ON liquidity_positions(provider_address);
  `);

  return db;
}
