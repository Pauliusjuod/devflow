import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';

// Modulis = dėžutė, kuri sako, kas į ją įeina
@Module({
  // Registruojame controller'į, kad NestJS žinotų apie /health
  controllers: [HealthController],
})
export class HealthModule {}
