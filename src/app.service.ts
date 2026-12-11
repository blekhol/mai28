import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Injectable()
export class AppService {
  constructor(private readonly db: PrismaService) {}
  
  favoritePoi(poiId: number, userId: number) {
    return this.db.poi.update({
      where: {id: poiId},
      data: {
        favoritedBy: {
          connect: {
            id: userId
          }
        }
      }
    });
  }
  getHello(): string {
    return 'Hello World!';
  }
}
