import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor(config: ConfigService) {
    const dbUrl = config.get<string>('DATABASE_URL');
    const pool = new Pool({ connectionString: dbUrl });
    const adapter = new PrismaPg(pool);
    // console.log(adapter);
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }
}
