import { Module } from '@nestjs/common';
import { HrServiceController } from './hr_service.controller';
import { HrServiceService } from './hr_service.service';

@Module({
  imports: [],
  controllers: [HrServiceController],
  providers: [HrServiceService],
})
export class HrServiceModule {}
