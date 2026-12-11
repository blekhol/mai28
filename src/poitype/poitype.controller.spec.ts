import { Test, TestingModule } from '@nestjs/testing';
import { PoitypeController } from './poitype.controller.js';
import { PoitypeService } from './poitype.service.js';

describe('PoitypeController', () => {
  let controller: PoitypeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PoitypeController],
      providers: [PoitypeService],
    }).compile();

    controller = module.get<PoitypeController>(PoitypeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
