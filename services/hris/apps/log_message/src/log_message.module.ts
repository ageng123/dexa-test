import { Module } from '@nestjs/common';
import { LogMessageController } from './log_message.controller';
import { LogMessageService } from './log_message.service';
import {ConfigModule} from "@nestjs/config";

@Module({
  imports: [
      ConfigModule.forRoot({})
  ],
  controllers: [LogMessageController],
  providers: [LogMessageService],
})
export class LogMessageModule {}
