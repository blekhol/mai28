import { Module } from '@nestjs/common';
import { PoitypeService } from './poitype.service.js';
import { PoitypeController } from './poitype.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [PoitypeController],
  providers: [PoitypeService],
})
export class PoitypeModule {}
