import {Injectable, UnauthorizedException} from "@nestjs/common";
import * as argon2 from "argon2";
import {AuthRepository} from "./auth.repository";
import {JwtService} from "@nestjs/jwt";

@Injectable()
export class AuthService {
    constructor(
        private readonly authRepos: AuthRepository,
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
    async login(
        data: any
    ){
        return this.authRepos.login(
            data.username,
            data.password,
        )
            .then(data => {
                return {
                    ...data,
                    access_token: this.jwtService.sign({
                        id: data.id,
                        employeeId: data.employee_id,
                    })
                }
            })
            .catch(e => {
                console.error("Failed to authenticate", e);
            throw new UnauthorizedException("Wrong Username or Password !")
        });
    }
}