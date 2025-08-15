import {Body, Controller, Get, Patch, Post, Req, Request, UseGuards} from '@nestjs/common';
import {AbsenceServiceRepository} from "./absence_service.repository";
import {GlobalAuthJwtGuard} from "@app/auth/auth.guard";

@Controller("absence")
export class AbsenceServiceController {
  constructor(
      private readonly repos: AbsenceServiceRepository,
  ) {}
  @Patch()
  @UseGuards(GlobalAuthJwtGuard)

  async postingAbsence(@Body() body: any, @Req() req: any): Promise<any> {
    try {
      const checkAbsence = await this.repos.checkAbsence(req.user.employeeId)
      let absence;
      if(!checkAbsence){
       absence = await this.repos.postingAbsence(req.user.employeeId,body)
      }else{
       let curData = await this.repos.getAbsence(req.user.employeeId)

       absence = await this.repos.patchAbsence(`${curData?.id}`, body)
      }
      return {
        message: "Update Data Berhasil",
        success: true,
        data: {
          ...absence
        },
      }
    }catch(err){
      throw err
    }
  }
  @Get()
  @UseGuards(GlobalAuthJwtGuard)
  async getTodayAttendance(@Req() req: any): Promise<any> {
    try {
      let absence = await this.repos.getAbsence(req.user.employee_id);

      return {
        message: "Update Data Berhasil",
        success: true,
        data: {
          ...absence
        },
      }
    }catch(err){
      throw err
    }
  }
}
