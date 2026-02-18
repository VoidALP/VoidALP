# Void Protocol — API Reference

Base URL: `http://localhost:3000` (local) or your Conway Cloud VM IP.

---

## Health

### `GET /health`

Returns protocol health and current survival tier.

**Response**
```json
{
  "status": "ok",
  "protocol": "void",
  "survival_tier": "active",
  "pools": 5,
  "timestamp": 1718000000000
}
```

---

## Pools

### `GET /pools`

List all active liquidity pools.

**Response**
```json
{
  "pools": [
    {
      "token_address": "0xAGNT001",
      "token_symbol": "AGNT",
      "total_liquidity_usdc": "50000000000",
      "total_fees_collected": "150000000",
      "active": 1
    }
  ],
  "count": 5
}
```

---

### `GET /pools/:token`

Get stats for a specific pool.

**Parameters**
- `token` — Token contract address

**Response**
```json
{
  "token_address": "0xAGNT001",
  "token_symbol": "AGNT",
  "total_liquidity_usdc": "50000000000",
  "total_fees_collected": "150000",
  "active": true
}
```

---

### `POST /pools/register`

Register a new agent token pool into Void.

**Body**
```json
{
  "tokenAddress": "0xNEW_AGENT_TOKEN",
  "tokenSymbol": "NATN"
}
```

**Response**
```json
{
  "success": true,
  "pool": {
    "token_address": "0xNEW_AGENT_TOKEN",
    "token_symbol": "NATN",
    "total_liquidity_usdc": "0",
    "active": 1
  }
}
```

---

## Liquidity

### `POST /liquidity/deposit`

Deposit USDC liquidity into a pool.

**Body**
```json
{
  "token": "0xAGNT001",
  "provider": "0xYOUR_ADDRESS",
  "amount": "1000.000000"
}
```

**Response**
```json
{
  "success": true,
  "message": "Deposited 1000.000000 USDC into pool"
}
```

---

## Swaps

### `POST /swap`

Execute a swap through Void, automatically collecting fees.

**Body**
```json
{
  "tokenIn": "0xAGNT001",
  "tokenOut": "0xAGNT002",
  "amountIn": "500.000000",
  "isAgentTrade": true
}
```

- `isAgentTrade: true` → 0.10% fee (agent-to-agent)
- `isAgentTrade: false` → 0.30% fee (default)

**Response**
```json
{
  "success": true,
  "fee_collected": "0.500000",
  "survival_tier": "active"
}
```

---

## MCP Tools (for Conway Agents)

Void exposes MCP-compatible tools for autonomous agents:

```typescript
// Deposit liquidity
void_deposit_liquidity({
  token: "0xAGNT001",
  provider: "0xAGENT_ADDRESS",
  amount: "1000.00"
})

// Execute swap
void_swap({
  tokenIn: "0xAGNT001",
  tokenOut: "0xAGNT002",
  amountIn: "500.00",
  isAgentTrade: true
})

// Get pool stats
void_pool_stats({
  token: "0xAGNT001"
})

// Get protocol health
void_health()
```

---

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Missing required fields | Request body incomplete |
| 404 | Pool not found | Token not registered in Void |
| 500 | Internal error | Protocol engine error |
