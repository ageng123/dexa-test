import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Body,
  Param,
  NotFoundException,
  UseGuards,
  Req
} from '@nestjs/common';
import { EmployeeServiceService } from './employee_service.service';
import {EmployeeServiceRepository} from "./employee_service.repository";
import {EmployeeInputDto, EmployeeUpdateDto} from "./employeeInput.dto";
import {GlobalAuthJwtGuard} from "@app/auth/auth.guard";
import {GlobalAuthService} from "@app/auth";

@Controller("employee")
export class EmployeeServiceController {
  constructor(
      private readonly repos: EmployeeServiceRepository,
      private readonly authService: GlobalAuthService
  ) {}

  @Post()
  @UseGuards(GlobalAuthJwtGuard)
  async storeEmployee(
      @Body() data: EmployeeInputDto
  ): Promise<any> {
    console.warn(typeof this.repos)
    const password = await this.authService.hashPassword(`${data?.password}`);
    return this.repos.createUser({
      ...data,
      password: password,
    })
  }
  @Put(":id")
  @UseGuards(GlobalAuthJwtGuard)
  async updateEmployee(@Param('id') id: string, @Body() data: EmployeeUpdateDto): Promise<any> {
    const user = await this.repos.getUserById(id)
    if(!user) throw new NotFoundException(`Invalid User`)
    const employee = await this.repos.getEmployeeById(user?.employee?.id ?? '');
    return this.repos.updateUser(id, {
        company_mail: data?.company_mail ?? `${user?.company_mail}`,
        email: data?.company_mail ?? `${user?.email}`,
        password: data?.password ? await this.authService.hashPassword(data.password) : `${user?.password}`
    }, {
      first_name: data.first_name ?? `${user?.employee?.first_name}`,
      last_name: data.last_name ?? `${user?.employee?.last_name}`,
      avatar: data.avatar ?? `${user?.employee?.avatar}`,
      phone_number: data.phone_number ?? `${user?.employee?.phone_number}`,
    });
  }
  @Get("")
  @UseGuards(GlobalAuthJwtGuard)
  async getEmployee(): Promise<any> {
    let data = await this.repos.getAll()

    return {
      data,
      success: true,
    };
  }
  @Get("self")
  @UseGuards(GlobalAuthJwtGuard)
  selfDetail(@Req() req: any){
    console.warn(req.user);

    return this.repos.getUserById(req.user.id)
  }
  @Patch("self")
  @UseGuards(GlobalAuthJwtGuard)
  async selfUpdate(@Req() req: any, @Body() data: EmployeeUpdateDto): Promise<any> {
    const user = await this.repos.getUserById(req.user.id)
    if(!user) throw new NotFoundException(`Invalid User`)

    return this.repos.updateUser(`${user?.id}`, {
      company_mail: data?.company_mail ?? `${user?.company_mail}`,
      email: data?.company_mail ?? `${user?.email}`,
      password: data?.password ? await this.authService.hashPassword(data.password) : `${user?.password}`
    }, {
      first_name: data.first_name ?? `${user?.employee?.first_name}`,
      last_name: data.last_name ?? `${user?.employee?.last_name}`,
      avatar: data.avatar ?? `${user?.employee?.avatar}`,
    });
  }
  @Get(":id")
  @UseGuards(GlobalAuthJwtGuard)
  getEmployeeById(@Param("id") id): any {
    return this.repos.getUserById(id)
  }
  @Patch("suspend/:id")
  @UseGuards(GlobalAuthJwtGuard)
  suspendEmployee(@Param("id") id: string): any {
    return this.repos.updateUser(id, {status: "SUSPENDED"}, {})
  }
  @Delete(":id")
  @UseGuards(GlobalAuthJwtGuard)
  async deleteEmployee(@Param("id") id,@Body() data): Promise<any> {
    const user  = await this.repos.getUserById(id)
    return this.repos.deleteUser(id,`${user?.employee?.id}`)
  }

}
