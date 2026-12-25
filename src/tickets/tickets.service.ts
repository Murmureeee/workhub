// src/tickets/tickets.service.ts
import { Injectable } from '@nestjs/common'
import { UsersService } from '../users/user.service.js'
import type { CreateTicketDto, UpdateTicketDto } from './tickets.schema.js'

export interface Ticket {
  id: string
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  assigneeId: string | null
  createdAt: string
}

@Injectable()
export class TicketsService {
  constructor(private readonly usersService: UsersService) { }

  private readonly tickets: Ticket[] = [
    {
      id: '1',
      title: '会议室投影仪无画面',
      description: '3 楼 A 会议室 HDMI 线接入后一直蓝屏',
      priority: 'high',
      status: 'open',
      assigneeId: null,
      createdAt: '2026-01-10T09:00:00.000Z',
    },
    {
      id: '2',
      title: '申请开通新员工 VPN',
      description: '新入职研发同事需要访问测试环境',
      priority: 'medium',
      status: 'in_progress',
      assigneeId: '1',
      createdAt: '2026-01-10T10:30:00.000Z',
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

  findOne(id: string): Ticket | undefined {
    return this.tickets.find((item) => item.id === id)
  }

  create(input: CreateTicketDto) {
    const hasAssignee = (input.assigneeId && this.usersService.findById(input.assigneeId)) ? true : false

    const ticket: Ticket = {
      id: String(this.nextId++),
      title: input.title,
      description: input.description ?? '',
      priority: input.priority ?? 'medium',
      status: hasAssignee ? 'in_progress' : 'open',
      assigneeId: input.assigneeId ?? null,
      createdAt: new Date().toISOString(),
    }
    this.tickets.push(ticket)
    return ticket
  }

  update(
    id: string,
    input: UpdateTicketDto,
  ) {
    const ticket = this.findOne(id)
    if (!ticket) return undefined
    if (input.title !== undefined) ticket.title = input.title
    if (input.description !== undefined) ticket.description = input.description
    if (input.priority !== undefined) ticket.priority = input.priority
    if (input.status !== undefined) ticket.status = input.status
    return ticket
  }

  claim(id: string, assigneeId: string) {
    const ticket = this.findOne(id)
    if (!ticket) return { error: `找不到编号为 ${id} 的工单` }
    if (!this.usersService.findById(assigneeId)) {
      return { error: `领取人 ${assigneeId} 不存在` }
    }
    ticket.assigneeId = assigneeId
    ticket.status = 'in_progress'
    return ticket
  }


  remove(id: string): boolean {
    const index = this.tickets.findIndex((item) => item.id === id)
    if (index === -1) return false
    this.tickets.splice(index, 1)
    return true
  }
}