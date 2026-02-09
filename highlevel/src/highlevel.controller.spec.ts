import { Test, TestingModule } from '@nestjs/testing';
import { HighlevelController } from './highlevel.controller';
import { HighlevelService } from './highlevel.service';

describe('HighlevelController', () => {
  let highlevelController: HighlevelController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [HighlevelController],
      providers: [HighlevelService],
    }).compile();

    highlevelController = app.get<HighlevelController>(HighlevelController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(highlevelController.getHello()).toBe('Hello World!');
    });
  });
});
