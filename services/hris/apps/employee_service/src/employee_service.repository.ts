import {Injectable} from "@nestjs/common";
import {EmployeeServiceModel} from "./employee_service.model";

@Injectable()
export class EmployeeServiceRepository {
    constructor(
        private readonly model: EmployeeServiceModel
    ) {
    }
    async getAll(){
        const user = await this.model.getAllUser()
        const data = await this.model.getAll([...user.map(i => i.id)]);
        const tmpData: any = [];
        for(let i of data){
            const user = await this.model.getUserByIdEmployee(i.id)
            tmpData.push({
                ...i,
                user,
            })
        }
        return tmpData;
    }
    async getEmployeeById(id: string){
        const data = await this.model.getByIdEmployee(id);
        return {
            ...data,
            users: await this.model.getUserByIdEmployee(id)
        }
    }
    async getUserById(id: string){
        const data = await this.model.getByIdUsers(id)
        return {
            ...data,
            employee: await this.model.getByIdEmployee(`${data?.employee_id}`)
        }
    }
    createUser(data: any){
        return this.model.store(data)
    }
    async updateUser(userId: string, usersData?: any, employeeData?: any){
        const update = await this.model.updateUsers(userId, usersData)
        return this.model.updateEmployee(update.employee_id, employeeData)
    }
    deleteUser(userId: string, employeeId: string){
        return this.model.delete(userId, employeeId);
    }
    createEmployeeRole(data: any) {
        return this.model.createRole(data)
    }
    updateEmployeeRole(id: string, data: any) {
        return this.model.updateRole(id, data)
    }
    async assignRole(userId: string, roleId: string){
    }
}
