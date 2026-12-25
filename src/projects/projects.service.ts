import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { CreateProjectDto, Project } from "./projects.schema.js";
import { UsersService } from "../users/users.service.js";

@Injectable()
export class ProjectsService {
  constructor(private usersService: UsersService) { }

  private readonly projects: Project[] = []
  private nextId = 1

  findAll() {
    return [...this.projects]
  }

  findOne(id: string) {
    return this.projects.find((project) => project.id === id)
  }

  findOneOrThrow(id: string) {
    const project = this.findOne(id)
    if (!project) {
      throw new NotFoundException(`找不到编号为 ${id} 的项目`)
    }
    return project
  }

  create(dto: CreateProjectDto) {
    if (this.projects.find((project) => project.key === dto.key)) {
      throw new ConflictException(`项目键 ${dto.key} 已存在`)
    }
    if (!this.usersService.findOne(dto.ownerId)) {
      throw new BadRequestException(`指定的项目负责人 ${dto.ownerId} 不存在`)
    }
    const project: Project = {
      id: String(this.nextId++),
      name: dto.name,
      key: dto.key,
      ownerId: dto.ownerId,
    }
    this.projects.push(project)
    return project
  }

  remove(id: string) {
    const index = this.projects.findIndex((project) => project.id === id)
    if (index === -1) {
      throw new NotFoundException(`找不到编号为 ${id} 的项目`)
    }
    this.projects.splice(index, 1)
  }
}