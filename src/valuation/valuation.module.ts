import { Module } from '@nestjs/common';
import { ValuationController } from './valuation.controller';
import { ValuationService } from './valuation.service';
import { MockServicesModule } from '../mock-services/mock-services.module';

@Module({
  imports: [MockServicesModule],
  controllers: [ValuationController],
  providers: [ValuationService],
})
export class ValuationModule {}
