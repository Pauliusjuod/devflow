import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { HealthModule } from './health/health.module'; // NAUJA

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // skaito .env
    PrismaModule,                              // ryšys su DB
    HealthModule,                              // NAUJA: /health
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}