import {IsEmail, IsNotEmpty, IsOptional, IsString, Matches, MinLength} from "class-validator";
import {PartialType} from "@nestjs/mapped-types";

export class EmployeeInputDto {
    @IsEmail()
    email: string

    @IsOptional()
    @IsEmail()
    company_mail?: string
    @IsNotEmpty()
    phone: string

    @IsString()
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    @Matches(/[A-Z]/, {
        message: 'Password must contain at least one uppercase letter',
    })
    @Matches(/[a-z]/, {
        message: 'Password must contain at least one lowercase letter',
    })
    @Matches(/\d/, {
        message: 'Password must contain at least one number',
    })
    @Matches(/[^A-Za-z0-9]/, {
        message: 'Password must contain at least one special character',
    })
    password: string;
    @IsNotEmpty()
    @IsString()
    first_name: string;
    @IsOptional()
    @IsString()
    last_name: string;

    @IsOptional()
    avatar?: string;
    @IsOptional()
    phone_number: string;
}
export class EmployeeUpdateDto extends PartialType(EmployeeInputDto) {
    @IsOptional()
    @IsString()
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    @Matches(/[A-Z]/, {
        message: 'Password must contain at least one uppercase letter',
    })
    @Matches(/[a-z]/, {
        message: 'Password must contain at least one lowercase letter',
    })
    @Matches(/\d/, {
        message: 'Password must contain at least one number',
    })
    @Matches(/[^A-Za-z0-9]/, {
        message: 'Password must contain at least one special character',
    })
    password?: string;
    @IsNotEmpty()
    phone: string
    @IsOptional()
    @IsString()
    first_name: string;

}