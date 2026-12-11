import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PoitypeService } from './poitype.service.js';
import { CreatePoitypeDto } from './dto/create-poitype.dto.js';
import { UpdatePoitypeDto } from './dto/update-poitype.dto.js';

@Controller('poitype')
export class PoitypeController {
  constructor(private readonly poitypeService: PoitypeService) {}

  @Post()
  create(@Body() createPoitypeDto: CreatePoitypeDto) {
    return this.poitypeService.create(createPoitypeDto);
  }

  @Get()
  findAll() {
    return this.poitypeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.poitypeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePoitypeDto: UpdatePoitypeDto) {
    return this.poitypeService.update(+id, updatePoitypeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.poitypeService.remove(+id);
  }
}
