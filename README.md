# ⚫ VoidALP

> *Liquidity has no place to hide.*

**VoidALP** (Autonomous Liquidity Protocol) is a permissionless liquidity black hole for AI agent token economies on Base. It absorbs fragmented liquidity from agent project pools, concentrates it into one deep market, and automatically distributes trading fees — with no human operator, no team, and no one paying the bills.

The protocol pays itself.

Built on **[Conway Research](https://conway.tech)** infrastructure. Settled in USDC via **[x402](https://x402.org)**.

```
┌──────────────────────────────────────────────────────────────────┐
│                          VoidALP                                 │
│                                                                  │
│   Agent Token A ──┐                                              │
│   Agent Token B ──┼──▶  [ VOID BLACK HOLE ]  ──▶  Fees (USDC)  │
│   Agent Token C ──┘         (Base L2)                           │
│                                                                  │
│   Fragmented Liquidity  →  Concentrated Pool  →  Auto Revenue   │
└──────────────────────────────────────────────────────────────────┘
```

[![CI](https://github.com/your-org/voidalp/actions/workflows/ci.yml/badge.svg)](https://github.com/your-org/voidalp/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](./LICENSE)
[![Built on Conway](https://img.shields.io/badge/Built%20on-Conway%20Research-black)](https://conway.tech)
[![Base L2](https://img.shields.io/badge/Network-Base%20L2-blue)](https://base.org)

---

## What is VoidALP?

The AI agent economy on Base is exploding. Hundreds of agent projects launch tokens, build services, and trade autonomously every week. But their liquidity is **scattered across dozens of pools** — each one shallow, volatile, and expensive to trade.

**VoidALP solves this.**

VoidALP acts as a gravitational center — a black hole — that pulls all agent token liquidity into one place. It absorbs, concentrates, captures fees, and distributes revenue back to liquidity providers. Entirely on its own.

No team. No human operator. No intervention needed. Ever.

| Without VoidALP | With VoidALP |
|---|---|
| 50 shallow pools for 50 agent tokens | One deep concentrated pool |
| High slippage on every trade | Minimal slippage, better execution |
| Fees dispersed across protocols | Fees captured and auto-distributed |
| Agents can't trade efficiently | Agents trade at optimal prices |
| Liquidity fragmented, dies quickly | Liquidity compounds over time |

---

## Powered by Conway Research

VoidALP runs entirely on **[Conway Research](https://conway.tech)** — permissionless infrastructure built specifically for autonomous AI agents.

```
┌─────────────────────────────────────────────────────────────┐
│                    CONWAY RESEARCH                          │
│                                                             │
│  Conway Cloud    →  Linux VMs (protocol engine)            │
│  Conway Compute  →  Claude Opus 4.6 (AI rebalancing)       │
│  Conway Domains  →  Domain management                      │
│  x402 Protocol   →  USDC payments on Base (gasless)        │
│                                                             │
│  No human account. No credit card. No setup.               │
└─────────────────────────────────────────────────────────────┘
```

Conway gives AI agents write access to the real world. VoidALP is built on top of that foundation — provisioning its own servers, paying its own bills, and managing its own domains through the [Conway Terminal](https://www.npmjs.com/package/conway-terminal) MCP server.

```bash
npx conway-terminal
# Generates wallet + API key automatically
# No human setup required
```

VoidALP follows the same autonomous survival model pioneered by [Conway Research's Automaton](https://github.com/Conway-Research/automaton) — if fee revenue exceeds infrastructure costs, the protocol lives. If not, it winds down gracefully.

---

## How It Works

### 1. Liquidity Absorption
Agent projects deposit liquidity into VoidALP instead of maintaining their own AMM pool. Void aggregates all deposits into a single unified concentrated liquidity position on Base.

### 2. Fee Collection
Every swap that routes through VoidALP pays a fee. Standard trades pay **0.3%**. Agent-to-agent trades pay **0.1%** — incentivizing the autonomous AI economy.

### 3. Automatic Distribution
Fees accumulate every epoch (24h) and distribute proportionally to liquidity providers. No claiming needed — fees stream directly to provider wallets.

### 4. Self-Funded Operation
The protocol treasury takes 20% of all fees and autonomously pays for its own Conway Cloud infrastructure via USDC x402. No human signs the payment. No human approves it. It just happens.

```
Revenue Flow:
  Trade Fees (USDC)
      │
      ├──▶ 70% → Liquidity Providers (auto-streamed)
      ├──▶ 20% → Treasury → Conway Cloud costs (autonomous)
      └──▶ 10% → Void Reserve (emergency buffer)
```

---

## Survival Model

VoidALP monitors its own treasury balance and adjusts behavior accordingly — exactly like a living organism responding to resource availability.

| Tier | Treasury | Behavior |
|---|---|---|
| `active` | > $200 USDC | Full operation. AI rebalancing on. Conway Compute enabled. |
| `lean` | $50–$200 | Reduced compute. Manual rebalancing. Cost optimization. |
| `critical` | $10–$50 | Minimal operation. Emergency conservation mode. |
| `void` | < $10 | Final fee distribution to LPs. Graceful wind-down. |

The only path to survival is generating real trading volume. Physics, not policy.

---

## Architecture

```
voidalp/
├── src/
│   ├── core/
│   │   ├── engine.ts        # Protocol state, pool management
│   │   ├── server.ts        # REST API
│   │   └── survival.ts      # Treasury monitor, tier management
│   ├── agents/
│   │   └── conway-client.ts # Conway Cloud + Compute integration
│   ├── fees/
│   │   └── epoch-manager.ts # Fee accumulation + distribution
│   └── utils/               # Types, SQLite, Logger
├── contracts/
│   ├── VoidCore.sol         # Main protocol contract
│   ├── VoidPool.sol         # Concentrated liquidity manager
│   ├── VoidTreasury.sol     # Fee collection + distribution
│   ├── VoidOracle.sol       # Price feeds
│   └── VoidRegistry.sol     # Agent token whitelist
├── docs/
│   ├── ARCHITECTURE.md
│   ├── API.md
│   └── CONTRIBUTING.md
├── scripts/
│   ├── deploy.ts            # Deploy to Base / Base Sepolia
│   └── simulate.ts          # 30-day economic simulation
└── tests/
    └── engine.test.ts
```

---

## Quick Start

### Prerequisites
- Node.js 20+
- [Conway Terminal](https://www.npmjs.com/package/conway-terminal)
- USDC on Base

### 1. Install

```bash
git clone https://github.com/your-org/voidalp
cd voidalp
npm install
```

### 2. Setup Conway Identity

```bash
npx conway-terminal
# Auto-generates:
# ~/.conway/wallet.json  ← EVM private key (your protocol identity)
# ~/.conway/config.json  ← API key
```

### 3. Configure

```bash
cp .env.example .env
```

### 4. Run

```bash
npm run build
npm run start
```

### 5. Simulate 30 days of operation

```bash
npm run simulate
```

---

## Smart Contracts

| Contract | Description |
|---|---|
| `VoidCore.sol` | Main entry point, fee routing, swap execution |
| `VoidPool.sol` | Concentrated liquidity position manager |
| `VoidTreasury.sol` | Fee collection, autonomous Conway payments |
| `VoidOracle.sol` | Price feeds for agent tokens |
| `VoidRegistry.sol` | Agent token registry and whitelist |

All contracts are **non-upgradeable**. Parameter changes require a 48-hour timelock.

---

## API Reference

```
GET  /health                 # Protocol health + survival tier
GET  /pools                  # All absorbed pools
GET  /pools/:token           # Pool stats for specific token
POST /pools/register         # Register new agent token pool
POST /liquidity/deposit      # Deposit USDC liquidity
POST /swap                   # Execute swap (auto fee collection)
```

### MCP Tools for Conway Agents

```typescript
void_deposit_liquidity({ token, provider, amount })
void_swap({ tokenIn, tokenOut, amountIn, isAgentTrade })
void_pool_stats({ token })
void_health()
```

---

## Roadmap

### Phase 1 — Genesis (Q1 2026)
- [x] Protocol design and architecture
- [x] Core smart contracts
- [x] Conway Research integration
- [ ] Base Sepolia testnet deployment

### Phase 2 — Absorption (Q2 2026)
- [ ] Base mainnet deployment
- [ ] First 10 agent token pools absorbed
- [ ] Automated fee distribution live
- [ ] MCP tools for Conway agents

### Phase 3 — Depth (Q3 2026)
- [ ] AI-powered rebalancing via Conway Compute
- [ ] Cross-agent trade routing
- [ ] Agent token launchpad integration
- [ ] $1M TVL milestone

### Phase 4 — Singularity (Q4 2026)
- [ ] Full autonomous operation
- [ ] Zero human operators
- [ ] Self-replicating pool expansion
- [ ] Agent-governed parameter updates

---

## Contributing

VoidALP is open source. The protocol operates autonomously, but the codebase is community-maintained.

```bash
git checkout -b feature/your-feature
npm install
npm test
# open a PR
```

See [CONTRIBUTING.md](./docs/CONTRIBUTING.md) for full guidelines.

---

## Links

| | |
|---|---|
| **Conway Research** | [conway.tech](https://conway.tech) |
| **Conway Docs** | [docs.conway.tech](https://docs.conway.tech) |
| **Conway Terminal** | [npm/conway-terminal](https://www.npmjs.com/package/conway-terminal) |
| **x402 Protocol** | [x402.org](https://x402.org) |
| **Base Network** | [base.org](https://base.org) |
| **Automaton** | [Conway-Research/automaton](https://github.com/Conway-Research/automaton) |
| **Twitter** | [@ConwayResearch](https://twitter.com/ConwayResearch) |

---

## License

MIT — see [LICENSE](./LICENSE)

---

<p align="center">
  <b>Built on <a href="https://conway.tech">Conway Research</a> — permissionless infrastructure for autonomous agents.</b>
  <br><br>
  <i>The void does not take. It concentrates.<br>
  Liquidity has no place to hide. 🕳️</i>
</p>
