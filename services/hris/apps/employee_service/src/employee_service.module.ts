import { Module } from '@nestjs/common';
import { EmployeeServiceController } from './employee_service.controller';
import { EmployeeServiceService } from './employee_service.service';
import {PrismaService} from "../../hris/src/prisma/prisma.service";
import {EmployeeServiceRepository} from "./employee_service.repository";
import {EmployeeServiceModel} from "./employee_service.model";
import {AuthModule} from "@app/auth";

@Module({
  imports: [AuthModule],
  controllers: [EmployeeServiceController],
  providers: [
      EmployeeServiceService,
    PrismaService,
    EmployeeServiceRepository,
    EmployeeServiceModel],
})
export class EmployeeServiceModule {}
