import { Body, Controller, Delete, Get, HttpCode, Param, Post } from "@nestjs/common";
import { ProjectsService } from "./projects.service.js";
import { type CreateProjectDto, CreateProjectSchema } from "./projects.schema.js";

@Controller('api/projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) { }

  @Get()
  findAll() {
    return this.projectsService.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.projectsService.findOneOrThrow(id)
  }

  @Post()
  create(@Body({ schema: CreateProjectSchema }) dto: CreateProjectDto) {
    return this.projectsService.create(dto)
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string) {
    this.projectsService.remove(id)
  }
}