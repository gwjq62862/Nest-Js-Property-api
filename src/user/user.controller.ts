import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

import { JwtguardGuard } from 'src/auth/guard/jwtguard.ts/jwtguard.ts.guard';
import { RoleDecorator } from 'src/auth/decorators/role.decorator';
import { Role } from 'src/auth/enums/role.enum';
import { RoleGuardGuard } from 'src/auth/guard/role-guard/role-guard.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @UseGuards(JwtguardGuard)
  @Get("profile")
  findOne(@Req() req) {
    return this.userService.findOne(req.user.id);
  }

  

  @RoleDecorator(Role.Admin,Role.Editor)
 
  @UseGuards(RoleGuardGuard)
   @UseGuards(JwtguardGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
