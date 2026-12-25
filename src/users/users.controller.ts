import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { type CreateUserDto, CreateUserSchema } from "./users.schema.js";

@Controller('api/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Get()
  findAll() {
    return this.usersService.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOneOrThrow(id)
  }

  @Post()
  create(@Body({ schema: CreateUserSchema }) body: CreateUserDto) {
    return this.usersService.create(body)
  }
}