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
    const { name, lastName, email, password, username, phone, dpi, date_birth, rol } = createUserDto;
    const hashedPassword = bcrypt.hashSync(password, 10);
    const status = 1

    const existEmail = await this.prisma.user.findUnique({
      where: { email }
    });

    const existUsername = await this.prisma.user.findUnique({
      where: { username }
    });

    if (existEmail || existUsername) {
      throw new NotFoundException('User already exists');
    }

    const user = await this.prisma.user.create({
      data: {
        name,
        lastName,
        email,
        password: hashedPassword,
        username,
        phone,
        dpi,
        date_birth,
        rol,
        status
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
  //actualizar un dato en mi base de datos
  async update(id: number, updateUserDto: UpdateUserDto) {
    if (!id) {
      throw new NotFoundException('ID is required');
    }
    const user = await this.prisma.user.findUnique({
      where: { id }
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const { password } = updateUserDto;
    const data = {
      ...updateUserDto,
      ...(password && { password: await bcrypt.hash(password, 10) }),
    };
    return this.prisma.user.update({
      where: { id },
      data
    });
  }
  //desactivar un dato en mi base de datos
  async desactivate(id: number) {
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
      data: {
        status: 0
      }
    });
  }

  async activate(id: number) {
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
      data: {
        status: 1
      }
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
