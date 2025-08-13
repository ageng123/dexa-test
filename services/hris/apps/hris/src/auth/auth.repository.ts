import {Injectable} from "@nestjs/common";
import {PrismaService} from "../prisma/prisma.service";

@Injectable()
export class AuthRepository {
    constructor(
        private readonly dbService: PrismaService
    ){

    }
    login(
        username: string,
        password: string,
    ){
        return this.dbService.users.findFirstOrThrow({
            where: {
                OR: [
                    {
                        email: username,

                    },
                    {
                        company_mail: username,
                    }
                ],
                deleted_at: null,
                status: "ACTIVE"
            }
        })
    }
}