import {PrismaService} from "../../hris/src/prisma/prisma.service";
import {Injectable} from "@nestjs/common";
import {v4 as uuidv4} from "uuid";
@Injectable()
export class EmployeeServiceModel {
    constructor(
        private readonly dbService: PrismaService
    ) {
    }
    getByIdEmployee(id: string){
        return this.dbService.employees.findFirst({
            where: {
                id
            },
        })
    }
    getByIdUsers(id: string){
        return this.dbService.users.findFirst({
            where: {
                id
            },
        })
    }
    getUserByIdEmployee(id: string){
        return this.dbService.users.findFirst({
            where: {
                employee_id: id
            }
        })
    }
    getAll(){
        return this.dbService.employees.findMany()
    }
    store(data: any){
        let employeeId = uuidv4()
        let userId = uuidv4()
        return this.dbService.$transaction(
            [
                this.dbService.employees.create({
                    data: {
                        id: employeeId,
                        first_name: data.first_name,
                        last_name: data.last_name,
                        avatar: data.avatar,
                        phone_number: data.phone_number,
                        tenant_id: null
                    } as any
                }),
                this.dbService.users.create({
                    data: {
                        email: data.email,
                        company_mail: data.company_mail,
                        password: data.password,
                        id: userId,
                        employee_id: employeeId,
                        status: "ACTIVE",
                        remember_me: false,
                    } as any
                }),

            ]
        )
    }
    updateUsers(id: string, data:any){
        return this.dbService.users.update({
            where: {
                id
            } as any,
            data
        })
    }
    updateEmployee(id: string, data:any){
        return this.dbService.employees.update({
            where: {
                id
            },
            data
        })
    }
    delete(userId: string, id: string){
        return this.dbService.$transaction([
            this.dbService.users.update({
                where: {
                    id: userId
                } as any,
                data: {
                    deleted_at: new Date()
                }
            }),
            this.dbService.employees.update({
                where: {
                    id
                },
                data: {
                    deleted_at:  new Date()
                }
            })
        ])
    }
}
