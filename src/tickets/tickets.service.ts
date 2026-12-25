// src/tickets/tickets.service.ts
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { UsersService } from '../users/users.service.js'
import type { CreateTicketDto, Ticket, UpdateTicketDto } from './tickets.schema.js'
import { ProjectsService } from '../projects/projects.service.js'



@Injectable()
export class TicketsService {
  constructor(private readonly usersService: UsersService, private readonly projectsService: ProjectsService) { }

  private readonly tickets: Ticket[] = [
    {
      id: '1',
      title: '会议室投影仪无画面',
      description: '3 楼 A 会议室 HDMI 线接入后一直蓝屏',
      priority: 'high',
      status: 'open',
      assigneeId: null,
      createdAt: '2026-01-10T09:00:00.000Z',
      projectId: null,
    },
    {
      id: '2',
      title: '申请开通新员工 VPN',
      description: '新入职研发同事需要访问测试环境',
      priority: 'medium',
      status: 'in_progress',
      assigneeId: '1',
      createdAt: '2026-01-10T10:30:00.000Z',
      projectId: null,
    },
  ]
  private nextId = 3

  findAll(params: { status?: string; page: number; pageSize: number }) {
    const filtered = params.status
      ? this.tickets.filter((item) => item.status === params.status)
      : this.tickets
    const total = filtered.length
    const start = (params.page - 1) * params.pageSize
    return {
      items: filtered.slice(start, start + params.pageSize),
      pagination: {
        page: params.page,
        pageSize: params.pageSize,
        total,
        totalPages: Math.ceil(total / params.pageSize),
      },
    }
  }

  getStats() {
    const counts = { open: 0, in_progress: 0, resolved: 0, closed: 0 }
    for (const ticket of this.tickets) {
      counts[ticket.status] += 1
    }
    return { total: this.tickets.length, byStatus: counts }
  }

  findOne(id: string): Ticket {
    const ticket = this.tickets.find((item) => item.id === id)
    if (!ticket) {
      throw new NotFoundException(`找不到编号为 ${id} 的工单`)
    }
    return ticket
  }

  create(dto: CreateTicketDto): Ticket {
    if (dto.assigneeId !== undefined && !this.usersService.findOne(dto.assigneeId)) {
      throw new BadRequestException(`指定的处理人 ${dto.assigneeId} 不存在`)
    }

    if (dto.projectId !== undefined && !this.projectsService.findOne(dto.projectId)) {
      throw new BadRequestException(`指定的项目 ${dto.projectId} 不存在`)
    }

    const ticket: Ticket = {
      id: String(this.nextId++),
      title: dto.title,
      description: dto.description,
      priority: dto.priority,
      status: dto.assigneeId ? 'in_progress' : 'open',
      assigneeId: dto.assigneeId ?? null,
      projectId: dto.projectId ?? null,
      createdAt: new Date().toISOString(),
    }
    this.tickets.push(ticket)
    return ticket
  }

  update(id: string, dto: UpdateTicketDto): Ticket {
    const ticket = this.findOne(id)
    if (ticket.status === 'closed') {
      throw new ConflictException(`工单 ${id} 已关闭，无法更新`)
    }
    if (dto.title !== undefined) ticket.title = dto.title
    if (dto.description !== undefined) ticket.description = dto.description
    if (dto.priority !== undefined) ticket.priority = dto.priority
    if (dto.status !== undefined) ticket.status = dto.status
    return ticket
  }

  claim(id: string, assigneeId: string) {
    const ticket = this.findOne(id)
    if (ticket.status !== 'open') {
      throw new ConflictException(`工单 ${id} 当前状态为 ${ticket.status}，无法重复领取`)
    }
    if (!this.usersService.findOne(assigneeId)) {
      throw new BadRequestException(`领取人 ${assigneeId} 不存在`)
    }
    ticket.assigneeId = assigneeId
    ticket.status = 'in_progress'
    return ticket
  }


  remove(id: string): void {
    const index = this.tickets.findIndex((item) => item.id === id)
    if (index === -1) {
      throw new NotFoundException(`找不到编号为 ${id} 的工单`)
    }
    this.tickets.splice(index, 1)
  }
}