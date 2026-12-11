import { Test, TestingModule } from '@nestjs/testing';
import { PoitypeService } from './poitype.service.js';

describe('PoitypeService', () => {
  let service: PoitypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PoitypeService],
    }).compile();

    service = module.get<PoitypeService>(PoitypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
