import { Module } from "@nestjs/common";
import { TicketsService } from "./tickets.service.js";
import { TicketsController } from "./tickets.controller.js";
import { UsersModule } from "../users/users.module.js";
import { ProjectsModule } from "../projects/projects.module.js";

@Module({
  imports: [UsersModule, ProjectsModule],
  controllers: [TicketsController],
  providers: [TicketsService,],
})
export class TicketsModule { }