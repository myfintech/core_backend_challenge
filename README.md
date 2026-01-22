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

**Valid Currencies:** USD, GBP, EUR, BTC, ETH, DOGE, SOL, ADA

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
├── mock-services/                  # DO NOT MODIFY
│   ├── API_DOCUMENTATION.md        # ⭐ SERVICE DOCUMENTATION - Read this!
│   ├── auth.service.ts             # API Stub
│   ├── bank-core.service.ts        # API Stub
│   ├── investment-core.service.ts  # API Stub
│   └── exchange.service.ts         # API Stub
│
└── valuation/                      # YOUR CODE GOES HERE
    ├── valuation.controller.ts
    ├── valuation.service.ts        # Implement this
    └── valuation.service.spec.ts   # Tests
```

---

## API Documentation

**Important:** Refer to **`src/mock-services/API_DOCUMENTATION.md`** for details on how to use the available services.

The services are:
- `AuthService` - Authentication
- `BankCoreService` - Bank account data
- `InvestmentCoreService` - Investment holdings
- `ExchangeService` - Currency conversion rates

---

## Running Tests

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
```

---

## Discussion Questions

After completing your implementation, be prepared to discuss:

1. If these services had very large datasets, would your solution still work? What would need to change?

2. How do you handle service outages?

3. Are there edge cases you can think of that you haven't handled so far? How would you handle those?

4. What changes might you make to add more sources of account data?

5. How would you handle a high throughput scenario with many requests a second?

6. Are there any test cases you would modify or add?

---

**Feel free to ask clarifying questions about the requirements.**
