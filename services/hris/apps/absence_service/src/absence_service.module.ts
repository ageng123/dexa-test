import { Module } from '@nestjs/common';
import { AbsenceServiceController } from './absence_service.controller';
import { AbsenceServiceService } from './absence_service.service';
import {PrismaService} from "../../hris/src/prisma/prisma.service";
import {AbsenceServiceRepository} from "./absence_service.repository";
import {AbsenceServiceModel} from "./absence_service.model";
import {AppModule} from "../../hris/src/app.module";
import {AuthModule} from "@app/auth";

@Module({
  imports: [AuthModule],
  controllers: [AbsenceServiceController],
  providers: [AbsenceServiceService, PrismaService, AbsenceServiceRepository, AbsenceServiceModel],
})
export class AbsenceServiceModule {}
