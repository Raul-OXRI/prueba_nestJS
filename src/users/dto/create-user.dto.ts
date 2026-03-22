import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
    @IsString()
    @MinLength(5)
    name: string;

    @IsString()
    @MinLength(5)
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8)
    password: string;
}