// Controller ir Get yra dekoratoriai: jie nurodo NestJS, ką ši klasė daro
import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
// Mūsų ryšys su duomenų baze (sukūrėme anksčiau)
import { PrismaService } from '../prisma/prisma.service';

// Visi šios klasės adresai prasideda /health
@Controller('health')
export class HealthController {
  // NestJS pats "įduoda" paruoštą PrismaService. Taip gauname prieigą prie DB
  constructor(private readonly prisma: PrismaService) {}

  // Šis metodas atsako į GET /health
  @Get()
  async check() {
    try {
      // Paprasčiausias klausimas DB. Jei ji atsako, ryšys veikia
      await this.prisma.$queryRaw`SELECT 1`;
      return { status: 'ok', database: 'up' };
    } catch {
      // Jei DB neatsako, grąžiname HTTP 503 (paslauga neprieinama)
      throw new ServiceUnavailableException({
        status: 'error',
        database: 'down',
      });
    }
  }
}
