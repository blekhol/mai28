import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { TownModule } from './town/town.module.js';
import { PoiModule } from './poi/poi.module.js';
import { PoitypeModule } from './poitype/poitype.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, TownModule, PoiModule, PoitypeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
