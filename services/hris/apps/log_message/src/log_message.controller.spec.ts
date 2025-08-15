import { Test, TestingModule } from '@nestjs/testing';
import { LogMessageController } from './log_message.controller';
import { LogMessageService } from './log_message.service';

describe('LogMessageController', () => {
  let logMessageController: LogMessageController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [LogMessageController],
      providers: [LogMessageService],
    }).compile();

    logMessageController = app.get<LogMessageController>(LogMessageController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(logMessageController.getHello()).toBe('Hello World!');
    });
  });
});
