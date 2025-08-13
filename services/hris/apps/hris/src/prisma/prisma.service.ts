import {Injectable, OnModuleInit} from '@nestjs/common';
import {PrismaClient} from "../../../../generated/prisma";
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit{
    // @ts-ignore
    async onModuleInit(): Promise<any> {
        await this.$connect();
    }
}
