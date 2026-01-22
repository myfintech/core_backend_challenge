# Internal Services API Documentation

> **Note:** These services simulate our legacy core banking and investment systems.

---

## AuthService

Authentication service for internal API access.

### Methods

#### `getToken()`

Retrieves an authentication token required for protected services.

**Returns:** A token string for use with authenticated endpoints.

---

## BankCoreService

Legacy banking core system API. Returns customer bank account data.

### Methods

#### `getBalances(page?: number, pageSize?: number)`

**Returns:** Bank account balances. Results are paginated.


---

## InvestmentCoreService

Legacy investment platform API. Returns customer investment holdings.


### Methods

#### `getHoldings(token: string)`

**Returns:** Investment holdings for the authenticated user.


---

## ExchangeService

Currency exchange rate service.

### Methods

#### `getRate(from: string, to: string)`

Gets the exchange rate between two currencies.

**Returns:** Exchange rate multiplier. Multiply source amount by this rate to get target amount.


#### `getSupportedCurrencies()`

**Returns:** List of supported currency codes.
