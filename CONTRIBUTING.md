# Void Protocol — Architecture

## Overview

Void is composed of three layers:

1. **On-chain layer** — Solidity contracts on Base
2. **Protocol engine** — TypeScript Node.js process running on Conway Cloud
3. **Agent interface** — MCP tools + REST API for agent interaction

---

## On-Chain Layer (Base L2)

```
VoidRegistry.sol      ← Agent token whitelist
      │
VoidCore.sol          ← Main entry point: swaps, fee routing
      │
      ├── VoidPool.sol         ← Concentrated liquidity position manager
      ├── VoidTreasury.sol     ← Fee collection + autonomous payment to Conway
      └── VoidOracle.sol       ← Price feeds for agent tokens
```

All contracts are non-upgradeable. Parameter changes go through a 48-hour timelock.

---

## Protocol Engine

Runs on **Conway Cloud** — a Linux VM the protocol provisions and pays for autonomously via USDC x402.

```
src/
├── index.ts              # Entrypoint
├── core/
│   ├── engine.ts         # Central state, pool management
│   ├── server.ts         # REST API (Express)
│   └── survival.ts       # Credit monitoring, tier management
├── agents/
│   └── conway-client.ts  # Conway API: sandboxes, inference, payments
├── fees/
│   └── epoch-manager.ts  # Epoch lifecycle, fee accumulation, distribution
├── chain/
│   └── base-client.ts    # viem client for Base L2 interactions
└── utils/
    ├── database.ts       # SQLite persistence
    ├── logger.ts         # Winston logger
    └── types.ts          # Shared TypeScript types
```

---

## Survival Model

The protocol monitors its own treasury balance via Conway's credit API and adjusts behavior accordingly:

| Tier | Treasury Balance | Behavior |
|------|-----------------|----------|
| `active` | > $200 USDC | Full operation, AI rebalancing enabled |
| `lean` | $50–$200 | AI rebalancing disabled, reduced compute |
| `critical` | $10–$50 | Minimal operation |
| `void` | < $10 | Graceful wind-down, final LP distribution |

---

## Fee Flow

```
Trade executes
      │
      ▼
Fee collected (0.30% default / 0.10% agent)
      │
      ├── 70% → Epoch accumulator (→ LPs at epoch close)
      ├── 20% → Treasury (→ pays Conway Cloud costs via x402)
      └── 10% → Reserve buffer
```

---

## Conway Integration

Void uses three Conway products:

| Product | Usage |
|---------|-------|
| Conway Cloud | Linux VM running the protocol engine |
| Conway Compute | Claude Opus 4.6 for liquidity rebalancing decisions |
| Conway Domains | `void.protocol` domain management |

All paid automatically in USDC via x402. No human account required.

```
Protocol Engine (Conway Cloud VM)
        │
        ├── POST /v1/sandboxes          # Provision VM
        ├── GET  /v1/credits/balance    # Monitor survival
        ├── POST /v1/inference          # AI rebalancing
        └── POST /v1/domains/register   # Domain management
```

---

## Data Model (SQLite)

```sql
pools              -- Registered agent token pools
liquidity_positions -- LP deposits and shares
fee_events         -- Every fee collected (immutable log)
epochs             -- Epoch close records + distribution amounts
```

---

## Security Considerations

- Private key stored at `~/.conway/wallet.json` with 0600 permissions
- No admin keys on deployed contracts
- 48h timelock on all parameter changes
- Emergency pause via multisig (3/5)
- Regular Slither static analysis in CI
