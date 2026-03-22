import { Controller, Get, Post, Body, Patch, Param, Delete, Put, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Roles } from 'src/common/roles.decorator';
import { RolesGuard } from 'src/common/roles.guard';
import { JwtAuthGuard } from 'src/auth/jwt/jwt.guard';

@Controller('/users')
@UseGuards(JwtAuthGuard,RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  //ver todos los datos de mi base de datos
  @Get('/')
  @Roles('admin')
  allRegister() {
    return this.usersService.allRegister();
  }

  //ver un dato especifico de mi base de datos
  @Get('/:id')
  // @Roles('admin')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  //crear un dato en mi base de datos
  @Post('/store')
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.store(createUserDto);
  }

  //actualizar un dato en mi base de datos
  @Put('/update/:id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  //desactivar un dato en mi base de datos
  @Patch('/desactivate/:id')
  desactivate(@Param('id') id: Number) {
    return this.usersService.desactivate(+id);
  }

  //activar un dato en mi base de datos
  @Patch('/activate/:id')
  activate(@Param('id') id: Number) {
    return this.usersService.activate(+id);
  }

  @Delete('/delete/:id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
