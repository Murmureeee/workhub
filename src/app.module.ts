import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { UsersModule } from './users/users.module.js';
import { TicketsModule } from './tickets/tickets.module.js';
import { APP_PIPE } from '@nestjs/core';
import { ProjectsModule } from './projects/projects.module.js';

@Module({
  imports: [UsersModule, TicketsModule, ProjectsModule],
  controllers: [AppController],
  providers: [
    {
      provide: APP_PIPE,
      useClass: StandardSchemaValidationPipe
    }
  ]
})
export class AppModule { }
