import { Module } from '@nestjs/common';
import { HrServiceController } from './hr_service.controller';
import { HrServiceService } from './hr_service.service';
import {WinstonModule} from "nest-winston"
import {appLogger} from "../../log_message/src/logging/logger";

@Module({
  imports: [
      WinstonModule.forRoot({
        instance: appLogger
      })
  ],
  controllers: [HrServiceController],
  providers: [HrServiceService],
})
export class HrServiceModule {}
