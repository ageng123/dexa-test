import {Injectable, UnauthorizedException} from "@nestjs/common";
import * as argon2 from "argon2";
import {JwtService} from "@nestjs/jwt";

@Injectable()
export class GlobalAuthService {
    constructor(
        private readonly jwtService: JwtService
    ) {
    }
    async hashPassword(password: string): Promise<string> {
        return await argon2.hash(password, {
            type: argon2.argon2id,
            memoryCost: 2 ** 16,
            timeCost: 3,
            parallelism: 1
        })
    }
    async verifyPassword(password: string, hashed: string): Promise<boolean> {
        return await argon2.verify(hashed, password);
    }
}