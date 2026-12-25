import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { UsersService } from "./user.service.js";
import { type CreateUserDto, CreateUserSchema } from "./user.schema.js";

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Get()
  findAll() {
    return this.usersService.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findById(id) ?? { message: `找不到编号为 ${id} 的用户` }
  }

  @Post()
  create(@Body({ schema: CreateUserSchema }) body: CreateUserDto) {
    return this.usersService.create(body)
  }
}