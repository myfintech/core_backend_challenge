# Backend Engineer Challenge: Portfolio Aggregator

## Welcome

This is your technical interview challenge. You'll be building a **Portfolio Aggregator** service that calculates a user's total net worth by fetching data from multiple "legacy" core systems.

**Estimated Time:** 45-60 minutes

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run tests (they will fail until you implement the solution)
npm test

# 3. Start the server (optional, for manual testing)
npm start
```

---

## The Task

Implement the `ValuationService` to aggregate financial data from two legacy systems and calculate the total portfolio value in a requested currency.

### The Endpoint

```
GET /valuation/:targetCurrency
```

**Example:** `GET http://localhost:3000/valuation/USD`

**Expected Response:**
```json
{
  "targetCurrency": "USD",
  "totalValue": 114979.13,
  "assets": [
    { "source": "bank", "identifier": "CHK-001", "amount": 4250.75, "currency": "USD" },
    { "source": "bank", "identifier": "SAV-001", "amount": 12500.00, "currency": "USD" },
    { "source": "investment", "identifier": "BTC", "amount": 0.85, "currency": "BTC" },
    ...
  ]
}
```

---

## Requirements

1. **Fetch data** from both `BankCoreService` and `InvestmentCoreService`
2. **Normalize** the different response shapes into a unified `NormalizedAsset[]` format
3. **Convert** all values to the requested target currency using `ExchangeService`
4. **Calculate** and return the total portfolio value
5. **Handle** invalid input appropriately
6. **Consider** what happens when things go wrong

---

## What You Need To Implement

Open **`src/valuation/valuation.service.ts`** and implement the methods marked with `TODO`.

---

## Project Structure

```
src/
├── main.ts                         # App entry point
├── app.module.ts                   # Root module
│
├── interfaces/                     # TYPE DEFINITIONS (reference these)
│   ├── bank-account.interface.ts
│   ├── holding.interface.ts
│   └── normalized-asset.interface.ts
│
├── mock-services/                  # DO NOT MODIFY
│   ├── bank-core.service.ts        # Returns bank account balances
│   ├── investment-core.service.ts  # Returns crypto holdings
│   └── exchange.service.ts         # Returns exchange rates
│
└── valuation/                      # YOUR CODE GOES HERE
    ├── valuation.controller.ts     # Endpoint (already wired up)
    ├── valuation.service.ts        # Implement this file
    └── valuation.service.spec.ts   # Tests for verification
```

---

## Available Services

### BankCoreService

```typescript
getBalances(): Promise<any>  // Returns bank account data
```

### InvestmentCoreService

```typescript
getHoldings(): Promise<any>  // Returns investment holdings
```

### ExchangeService

```typescript
getRate(from: string, to: string): number  // Returns conversion rate
getSupportedCurrencies(): string[]         // Returns supported currency codes
```

Take time to understand what these services return. The mock services simulate real-world legacy systems, which means the data may not always be clean or consistent.

---

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

The test suite will verify your implementation handles various scenarios correctly.

---

## Discussion Questions

After completing your implementation, be prepared to discuss:

1. How did you approach fetching data from multiple sources?
2. What trade-offs did you make in your implementation?
3. How would this service need to change to handle 1000 requests/second?
4. What would you add if you had more time?

---

**Feel free to ask clarifying questions about the requirements.**
