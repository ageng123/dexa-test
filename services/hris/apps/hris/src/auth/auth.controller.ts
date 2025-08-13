import {Body, Controller, Injectable, Post, UnauthorizedException} from "@nestjs/common";
import {AuthService} from "./auth.service";

@Injectable()
@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService
    ){}
    @Post("sign-in")
    async login(
        @Body() data: any
    ){
        let user: any = await this.authService.login(data)
        const verify = await this.authService.verifyPassword(data.password, user.password)
        if(!verify) throw new UnauthorizedException()
        delete user.password;
        delete user.id;
        delete user.employee_id;
        delete user.created_at;
        delete user.updated_at;
        delete user.deleted_at;
        return user;
    }
}