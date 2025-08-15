import {Injectable} from "@nestjs/common";
import {AbsenceServiceModel} from "./absence_service.model";
import {v4 as uuid} from "uuid";

@Injectable()
export class AbsenceServiceRepository {
    constructor(
        private readonly absenceModel: AbsenceServiceModel
    ) {
    }
    postingAbsence(
        employeeId: string,
        data: any
    ){
        const date = new Date()
        const input = data.type == "masuk" ? {clock_in: date} : {clock_out: date};
        return this.absenceModel.createAbsence(employeeId,{
            id: uuid(),
            date: date.getDate(),
            month: date.getMonth() + 1,
            year: date.getFullYear(),
            ...input,
        })
    }
    patchAbsence(
        id: string,
        data: any
    ){
        const date = new Date()
        const input = data.type == "masuk" ? {clock_in: date} : {clock_out: date};
        return this.absenceModel.updateAbsence(id, date,{
            ...input,
            date: date.getDate(),
            month: date.getMonth() + 1,
            year: date.getFullYear(),
        })
    }
    getAbsence(
        employeeId: string,

    ){
        return this.absenceModel.getByDate(employeeId, new Date()).catch(err => undefined)
    }
    async checkAbsence(
        employeeId: string
    ): Promise<boolean>{
        return await this.absenceModel.checkDate(employeeId, new Date()).then(a => true).catch(e => false)
    }
    async todayAbsence(
        employeeId: string,
    ){
        return this.absenceModel.getByDate(employeeId, new Date())
    }
}