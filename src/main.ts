import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  const port = 5555;
  await app.listen(port);
  
  console.log(`
====================================================
  Portfolio Aggregator Challenge
====================================================
  Server is running on: http://localhost:${port}
  
  Test endpoint: GET http://localhost:${port}/valuation/USD
  
  Your task: Implement the ValuationService methods
  See: src/valuation/valuation.service.ts
====================================================
  `);
}

bootstrap();
