import { Type } from 'class-transformer';
import { IsDate, IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
    @IsString()
    @MinLength(2)
    name: string;

    @IsString()
    @MinLength(2)
    lastName: string;

    @IsString()
    @MinLength(5)
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8)
    password: string;

    @IsString()
    @MinLength(2)
    username: string;

    @IsString()
    @MinLength(8)
    phone: string;

    @IsString()
    @MinLength(13)
    dpi: string;

    @Type(() => Date)
    @IsDate()
    date_birth: Date;

    @IsString()
    @MinLength(3)
    rol: string;
}