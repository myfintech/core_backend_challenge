import { Test, TestingModule } from '@nestjs/testing';
import { ValuationService } from './valuation.service';
import { AuthService } from '../mock-services/auth.service';
import { BankCoreService } from '../mock-services/bank-core.service';
import { InvestmentCoreService } from '../mock-services/investment-core.service';
import { ExchangeService } from '../mock-services/exchange.service';

/**
 * ============================================
 * TEST SUITE
 * ============================================
 *
 * Run: npm test
 * Watch mode: npm run test:watch
 */
describe('ValuationService', () => {
  let service: ValuationService;
  let authService: AuthService;
  let bankCoreService: BankCoreService;
  let investmentCoreService: InvestmentCoreService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ValuationService,
        AuthService,
        BankCoreService,
        InvestmentCoreService,
        ExchangeService,
      ],
    }).compile();

    service = module.get<ValuationService>(ValuationService);
    authService = module.get<AuthService>(AuthService);
    bankCoreService = module.get<BankCoreService>(BankCoreService);
    investmentCoreService = module.get<InvestmentCoreService>(
      InvestmentCoreService,
    );

    // Disable random failures during tests
    bankCoreService.setFailureRate(0);
    investmentCoreService.setFailureRate(0);
  });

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

    it('should fetch ALL bank accounts (handling pagination)', async () => {
      const result = await service.getValuation('USD');

      const bankAssets = result.assets.filter((a) => a.source === 'bank');
      
      // There are 10 total bank accounts in the mock data
      // If pagination is handled correctly, all should be fetched
      expect(bankAssets.length).toBeGreaterThanOrEqual(7);
    });

    it('should properly authenticate with investment service', async () => {
      const tokenSpy = jest.spyOn(authService, 'getToken');
      
      await service.getValuation('USD');

      expect(tokenSpy).toHaveBeenCalled();
    });

    it('should normalize assets with correct structure', async () => {
      const result = await service.getValuation('USD');

      result.assets.forEach((asset) => {
        expect(asset).toHaveProperty('source');
        expect(asset).toHaveProperty('identifier');
        expect(asset).toHaveProperty('amount');
        expect(asset).toHaveProperty('currency');
        expect(['bank', 'investment']).toContain(asset.source);
        expect(typeof asset.identifier).toBe('string');
        expect(typeof asset.amount).toBe('number');
        expect(typeof asset.currency).toBe('string');
      });
    });

    it('should calculate a reasonable total value in USD', async () => {
      const result = await service.getValuation('USD');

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
      expect(usdResult.totalValue).not.toEqual(eurResult.totalValue);
      expect(usdResult.totalValue).not.toEqual(gbpResult.totalValue);
    });
  });

  describe('Input Validation', () => {
    it('should throw an error for unsupported currency codes', async () => {
      await expect(service.getValuation('INVALID')).rejects.toThrow();
    });

    it('should handle case-insensitive currency codes', async () => {
      const lowerResult = await service.getValuation('usd');
      const upperResult = await service.getValuation('USD');

      expect(lowerResult.targetCurrency).toBe('USD');
      expect(upperResult.targetCurrency).toBe('USD');
    });
  });

  describe('Data Type Handling', () => {
    it('should handle various amount formats correctly', async () => {
      const result = await service.getValuation('USD');

      // All amounts should be numbers after normalization
      result.assets.forEach((asset) => {
        expect(typeof asset.amount).toBe('number');
        expect(isNaN(asset.amount)).toBe(false);
      });
    });
  });

  describe('Edge Cases', () => {
    it('should handle zero-balance accounts appropriately', async () => {
      const result = await service.getValuation('USD');

      // Total should still be calculated correctly even with zero balances
      expect(typeof result.totalValue).toBe('number');
    });

    it('should handle negative balance accounts appropriately', async () => {
      const result = await service.getValuation('USD');

      // Implementation choice: include or exclude
      expect(typeof result.totalValue).toBe('number');
    });
  });

  describe('Error Handling', () => {
    it('should handle BankCoreService failure', async () => {
      bankCoreService.setFailureRate(1);

      try {
        const result = await service.getValuation('USD');
        // If partial results returned, should have investment data only
        const bankAssets = result.assets.filter((a) => a.source === 'bank');
        expect(bankAssets.length).toBe(0);
      } catch (error: any) {
        expect(error.message).toBeDefined();
      }
    });

    it('should handle InvestmentCoreService failure', async () => {
      investmentCoreService.setFailureRate(1);

      try {
        const result = await service.getValuation('USD');
        const investmentAssets = result.assets.filter(
          (a) => a.source === 'investment',
        );
        expect(investmentAssets.length).toBe(0);
      } catch (error: any) {
        expect(error.message).toBeDefined();
      }
    });

    it('should handle both services failing', async () => {
      bankCoreService.setFailureRate(1);
      investmentCoreService.setFailureRate(1);

      await expect(service.getValuation('USD')).rejects.toThrow();
    });
  });
});
