import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
    name?: string;
    email?: string
    password?: string | undefined;
    username?: string;
    phone?: string;
    dpi?: string;
    date_birth?: Date;
    rol?: string;
}