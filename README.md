# Coding Challenge: Portfolio Aggregator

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

Implement the `ValuationService` to aggregate financial data from multiple internal services and calculate the total portfolio value in a requested currency.

### The Endpoint

```
GET /valuation/:targetCurrency
```

**Example:** `GET http://localhost:5555/valuation/USD`

**Expected Response:**
```json
{
  "targetCurrency": "USD",
  "totalValue": 114979.13,
  "assets": [
    { "source": "bank", "identifier": "CHK-001", "amount": 4250.75, "currency": "USD" },
    { "source": "investment", "identifier": "BTC", "amount": 0.85, "currency": "BTC" },
    ...
  ]
}
```

---

## Requirements

1. Aggregate data from all available sources
2. Normalize into the `NormalizedAsset` format (see `src/interfaces/`)
3. Convert all values to the requested target currency
4. Return the total portfolio value

---

## What You Need To Implement

Open **`src/valuation/valuation.service.ts`** and implement the `getValuation` method.

---

## Project Structure

```
src/
├── main.ts                         # App entry point
├── app.module.ts                   # Root module
│
├── interfaces/                     # Type definitions
│   └── normalized-asset.interface.ts
│
├── mock-services/                  # DO NOT MODIFY - explore these to understand the APIs
│   ├── auth.service.ts
│   ├── bank-core.service.ts
│   ├── investment-core.service.ts
│   └── exchange.service.ts
│
└── valuation/                      # YOUR CODE GOES HERE
    ├── valuation.controller.ts
    ├── valuation.service.ts        # Implement this
    └── valuation.service.spec.ts   # Tests
```

---

## Available Services

The following services are injected into `ValuationService`. Explore their implementations to understand how to use them.

- `AuthService`
- `BankCoreService`
- `InvestmentCoreService`
- `ExchangeService`

---

## Running Tests

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
```

---

## Discussion Questions

After completing your implementation, be prepared to discuss:

1. How did you approach the problem?
2. What challenges did you encounter?
3. What trade-offs did you make?
4. How would this change at scale?

---

**Feel free to ask clarifying questions about the requirements.**
