import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) { }

  // agregar datos a mi base de datos
  async store(createUserDto: CreateUserDto) {
    const { name, email, password } = createUserDto;
    const hashedPassword = bcrypt.hashSync(password, 10);
    const user = await this.prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword
      }
    })
    return user;
  }
  //ver todos los datos de mi base de datos
  allRegister() {
    return this.prisma.user.findMany();
  }
  //ver un dato especifico de mi base de datos
  async findOne(id: number) {
    if (!id || isNaN(id)) {
      throw new NotFoundException('ID is required');
    }
    const user = await this.prisma.user.findUnique({
      where: {
        id
      }
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    if (!id || isNaN(id)) {
      throw new NotFoundException('ID is required');
    }
    const user = await this.prisma.user.findUnique({
      where: {
        id
      }
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.prisma.user.update({
      where: {
        id
      },
      data: updateUserDto
    });
  }

  async remove(id: number) {
    if (!id || isNaN(id)) {
      throw new NotFoundException('ID is required');
    }
    const user = await this.prisma.user.findUnique({
      where: {
        id
      }
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.prisma.user.delete({
      where: {
        id
      }
    });
  }
}
