import {Injectable} from "@nestjs/common";
import {PrismaService} from "../../hris/src/prisma/prisma.service";

interface absenceType {
    clock_in?: Date,
    clock_out?: Date,
    date: number,
    year: number,
    month: number,
    id?: string,
}

@Injectable()
export class AbsenceServiceModel {
    constructor(
        private readonly dbService: PrismaService
    ) {

    }
    createAbsence(employeeId: string, data: absenceType){
        return this.dbService.absences.create({
            data: {...data, employee_id: employeeId} as any
        })
    }
    getByDate(employeeId: string, date: Date){
        return this.dbService.absences.findFirst({
            where: {
                date: date.getDate(),
                month: date.getMonth() + 1,
                year: date.getFullYear(),
                employee_id: employeeId
            } as any
        })
    }
    checkDate(employeeId: string, date: Date){
        return this.dbService.absences.findFirstOrThrow({
            where: {
                date: date.getDate(),
                month: date.getMonth() + 1,
                year: date.getFullYear(),
                employee_id: employeeId
            } as any
        })
    }
    updateAbsence(id: string, date: Date, data: absenceType){
        return this.dbService.absences.update({
            where: {
                date: date.getDate(),
                month: date.getMonth() + 1,
                year: date.getFullYear(),
                id: id
            } as any,
            data
        })
    }
}