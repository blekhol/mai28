import { Body, Controller, Get, Param, Post, Render } from '@nestjs/common';
import { AppService } from './app.service.js';
import { FavoritePoiDto } from './FavoritePoiDto.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App'
    }
  }

  @Post("/pois/:id/favorite")
  favoritePoi(
    @Param("id") poiId: string,
    @Body() body: FavoritePoiDto
  ) {
    return this.appService.favoritePoi(Number(poiId), body.userId);
  }
}
