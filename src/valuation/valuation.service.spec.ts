import { Test, TestingModule } from '@nestjs/testing';
import { ValuationService } from './valuation.service';
import { BankCoreService } from '../mock-services/bank-core.service';
import { InvestmentCoreService } from '../mock-services/investment-core.service';
import { ExchangeService } from '../mock-services/exchange.service';

/**
 * ============================================
 * TEST SUITE - Run these to verify your implementation
 * ============================================
 *
 * Run all tests:     npm test
 * Run in watch mode: npm run test:watch
 *
 * Tests are organized by category. Focus on completing the Core Functionality
 * tests first, then work through the additional challenges as time permits.
 */
describe('ValuationService', () => {
  let service: ValuationService;
  let bankCoreService: BankCoreService;
  let investmentCoreService: InvestmentCoreService;
  let exchangeService: ExchangeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ValuationService,
        BankCoreService,
        InvestmentCoreService,
        ExchangeService,
      ],
    }).compile();

    service = module.get<ValuationService>(ValuationService);
    bankCoreService = module.get<BankCoreService>(BankCoreService);
    investmentCoreService = module.get<InvestmentCoreService>(
      InvestmentCoreService,
    );
    exchangeService = module.get<ExchangeService>(ExchangeService);

    // Ensure no random failures during tests
    bankCoreService.setFailureRate(0);
    investmentCoreService.setFailureRate(0);
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // CORE FUNCTIONALITY
  // ═══════════════════════════════════════════════════════════════════════════
  describe('Core Functionality', () => {
    it('should return a ValuationResponse with correct structure', async () => {
      const result = await service.getValuation('USD');

      expect(result).toHaveProperty('targetCurrency');
      expect(result).toHaveProperty('totalValue');
      expect(result).toHaveProperty('assets');
      expect(result.targetCurrency).toBe('USD');
      expect(Array.isArray(result.assets)).toBe(true);
    });

    it('should include assets from both bank and investment sources', async () => {
      const result = await service.getValuation('USD');

      const bankAssets = result.assets.filter((a) => a.source === 'bank');
      const investmentAssets = result.assets.filter(
        (a) => a.source === 'investment',
      );

      expect(bankAssets.length).toBeGreaterThan(0);
      expect(investmentAssets.length).toBeGreaterThan(0);
    });

    it('should normalize bank accounts with correct structure', async () => {
      const result = await service.getValuation('USD');

      const bankAsset = result.assets.find(
        (a) => a.source === 'bank' && a.identifier === 'CHK-001',
      );
      expect(bankAsset).toBeDefined();
      expect(bankAsset).toMatchObject({
        source: 'bank',
        identifier: 'CHK-001',
        amount: 4250.75,
        currency: 'USD',
      });
    });

    it('should normalize investment holdings with correct structure', async () => {
      const result = await service.getValuation('USD');

      const btcHolding = result.assets.find((a) => a.identifier === 'BTC');
      expect(btcHolding).toBeDefined();
      expect(btcHolding).toMatchObject({
        source: 'investment',
        identifier: 'BTC',
        amount: 0.85,
        currency: 'BTC',
      });
    });

    it('should fetch data from both services concurrently (not sequentially)', async () => {
      const bankSpy = jest.spyOn(bankCoreService, 'getBalances');
      const investmentSpy = jest.spyOn(investmentCoreService, 'getHoldings');

      const startTime = Date.now();
      await service.getValuation('USD');
      const duration = Date.now() - startTime;

      expect(bankSpy).toHaveBeenCalledTimes(1);
      expect(investmentSpy).toHaveBeenCalledTimes(1);

      // If concurrent: ~150ms (max of 100ms + 150ms)
      // If sequential: ~250ms (100ms + 150ms)
      expect(duration).toBeLessThan(220);
    });

    it('should calculate a reasonable total value in USD', async () => {
      const result = await service.getValuation('USD');

      // Total should be substantial given the mock data
      expect(result.totalValue).toBeGreaterThan(50000);
      expect(typeof result.totalValue).toBe('number');
      expect(isNaN(result.totalValue)).toBe(false);
    });

    it('should support converting to different target currencies', async () => {
      const usdResult = await service.getValuation('USD');
      const eurResult = await service.getValuation('EUR');
      const gbpResult = await service.getValuation('GBP');

      expect(eurResult.targetCurrency).toBe('EUR');
      expect(gbpResult.targetCurrency).toBe('GBP');

      // Values should be different when converted
      expect(usdResult.totalValue).not.toEqual(eurResult.totalValue);
      expect(usdResult.totalValue).not.toEqual(gbpResult.totalValue);
    });
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // INPUT VALIDATION
  // ═══════════════════════════════════════════════════════════════════════════
  describe('Input Validation', () => {
    it('should throw an error for unsupported currency codes', async () => {
      await expect(service.getValuation('INVALID')).rejects.toThrow();
    });

    it('should handle case-insensitive currency codes', async () => {
      const lowerResult = await service.getValuation('usd');
      const upperResult = await service.getValuation('USD');
      const mixedResult = await service.getValuation('Usd');

      expect(lowerResult.targetCurrency).toBe('USD');
      expect(upperResult.targetCurrency).toBe('USD');
      expect(mixedResult.targetCurrency).toBe('USD');
    });
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // DATA TYPE HANDLING
  // ═══════════════════════════════════════════════════════════════════════════
  describe('Data Type Handling', () => {
    it('should handle string amounts from legacy bank data', async () => {
      const result = await service.getValuation('USD');

      // LEGACY-001 has amount as string '8500.00'
      const legacyAccount = result.assets.find(
        (a) => a.identifier === 'LEGACY-001',
      );

      if (legacyAccount) {
        // If included, amount should be converted to number
        expect(typeof legacyAccount.amount).toBe('number');
        expect(legacyAccount.amount).toBe(8500);
      }
      // If excluded, that's also a valid approach
    });

    it('should handle string amounts from legacy investment data', async () => {
      const result = await service.getValuation('USD');

      // SOL has amount as string '45.75'
      const solHolding = result.assets.find((a) => a.identifier === 'SOL');

      if (solHolding) {
        // If included, amount should be converted to number
        expect(typeof solHolding.amount).toBe('number');
        expect(solHolding.amount).toBe(45.75);
      }
      // If excluded, that's also a valid approach
    });

    it('should handle whitespace in string amounts', async () => {
      const result = await service.getValuation('USD');

      // LEGACY-003 has amount as string ' 500.25 ' with whitespace
      const legacyAccount = result.assets.find(
        (a) => a.identifier === 'LEGACY-003',
      );

      if (legacyAccount) {
        expect(typeof legacyAccount.amount).toBe('number');
        expect(legacyAccount.amount).toBe(500.25);
      }
    });
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // EDGE CASES
  // ═══════════════════════════════════════════════════════════════════════════
  describe('Edge Cases', () => {
    it('should handle zero-balance accounts appropriately', async () => {
      const result = await service.getValuation('USD');

      const closedAccount = result.assets.find(
        (a) => a.identifier === 'CLOSED-001',
      );
      const zeroHolding = result.assets.find((a) => a.identifier === 'DOGE');

      // Either excluded OR included with zero contribution to total
      if (closedAccount) {
        expect(closedAccount.amount).toBe(0);
      }
      if (zeroHolding) {
        expect(zeroHolding.amount).toBe(0);
      }
    });

    it('should handle negative balance accounts appropriately', async () => {
      const result = await service.getValuation('USD');

      const overdrawnAccount = result.assets.find(
        (a) => a.identifier === 'OVERDRAWN-001',
      );

      // Could be: excluded, included with negative value, or handled specially
      if (overdrawnAccount) {
        expect(overdrawnAccount.amount).toBe(-150.25);
      }
    });
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // ERROR HANDLING
  // ═══════════════════════════════════════════════════════════════════════════
  describe('Error Handling', () => {
    it('should handle BankCoreService failure gracefully', async () => {
      bankCoreService.setFailureRate(1); // Force failure

      // Should either: throw a meaningful error, or return partial results
      try {
        const result = await service.getValuation('USD');
        // If it returns, should have investment data only
        const bankAssets = result.assets.filter((a) => a.source === 'bank');
        expect(bankAssets.length).toBe(0);
      } catch (error: any) {
        // If it throws, error should be meaningful
        expect(error.message).toBeDefined();
      }
    });

    it('should handle InvestmentCoreService failure gracefully', async () => {
      investmentCoreService.setFailureRate(1); // Force failure

      // Should either: throw a meaningful error, or return partial results
      try {
        const result = await service.getValuation('USD');
        // If it returns, should have bank data only
        const investmentAssets = result.assets.filter(
          (a) => a.source === 'investment',
        );
        expect(investmentAssets.length).toBe(0);
      } catch (error: any) {
        // If it throws, error should be meaningful
        expect(error.message).toBeDefined();
      }
    });

    it('should handle both services failing simultaneously', async () => {
      bankCoreService.setFailureRate(1);
      investmentCoreService.setFailureRate(1);

      // Should throw a meaningful error when all data sources fail
      await expect(service.getValuation('USD')).rejects.toThrow();
    });
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // BONUS: Write your own test
  // ═══════════════════════════════════════════════════════════════════════════
  describe('Additional Tests', () => {
    it.todo(
      'CANDIDATE: Write a test for a scenario not covered above',
    );
  });
});
