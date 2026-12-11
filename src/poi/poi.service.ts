import { Injectable } from '@nestjs/common';
import { CreatePoiDto } from './dto/create-poi.dto.js';
import { UpdatePoiDto } from './dto/update-poi.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoiService {
constructor (private readonly db: PrismaService) {}

  create(createPoiDto: CreatePoiDto) {
    return this.db.poi.create({
      data: createPoiDto
    });
  }

  findAll() {
    return this.db.poi.findMany({
      include: {
        type: true
      }
    });
  }

  findOne(id: number) {
    return this.db.poi.findUniqueOrThrow({
      where: {id},
      include: {
        type: true
      }
    });
  }

  update(id: number, updatePoiDto: UpdatePoiDto) {
    return this.db.poi.update({
      data: updatePoiDto,
      where: {id}
    });
  }

  remove(id: number) {
    return this.db.poi.delete({where: {id}});
  }
}
