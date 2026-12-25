// src/tickets/tickets.controller.ts
import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common'

import { TicketsService } from './tickets.service.js'
import { type ClaimTicketDto, ClaimTicketSchema, type CreateTicketDto, CreateTicketSchema, type ListTicketsQuery, ListTicketsQuerySchema, type UpdateTicketDto, UpdateTicketSchema } from './tickets.schema.js'

@Controller('api/tickets')
export class TicketsController {
  // 只需要在构造函数里声明“我需要一个 TicketsService”
  constructor(private readonly ticketsService: TicketsService) { }

  @Get()
  findAll(
    @Query({ schema: ListTicketsQuerySchema }) query: ListTicketsQuery
  ) {
    return this.ticketsService.findAll(query)
  }

  @Get('stats')
  getStats() {
    return this.ticketsService.getStats()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ticketsService.findOne(id)
  }

  @Post()
  create(@Body({ schema: CreateTicketSchema }) dto: CreateTicketDto) {
    return this.ticketsService.create(dto)
  }


  @Patch(':id')
  update(@Param('id') id: string, @Body({ schema: UpdateTicketSchema }) dto: UpdateTicketDto) {
    return this.ticketsService.update(id, dto)
  }

  @Post(':id/claim')
  @HttpCode(200)
  claim(@Param('id') id: string, @Body({ schema: ClaimTicketSchema }) dto: ClaimTicketDto) {
    return this.ticketsService.claim(id, dto.assigneeId)
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string) {
    this.ticketsService.remove(id)
  }

}