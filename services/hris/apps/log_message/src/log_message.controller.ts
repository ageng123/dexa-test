import { Controller, Get } from '@nestjs/common';
import { LogMessageService } from './log_message.service';

@Controller()
export class LogMessageController {
  constructor(private readonly logMessageService: LogMessageService) {}

}
