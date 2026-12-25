import { Injectable } from "@nestjs/common";
import { CreateUserDto, User } from "./user.schema.js";

@Injectable()
export class UsersService {
  private readonly users: User[] = [
    { id: '1', name: 'Lin', email: 'lin@workhub.local', role: 'agent' },
    { id: '2', name: 'Mei', email: 'mei@workhub.local', role: 'member' },
  ]

  private nextId = 3

  findAll(): User[] {
    return [...this.users]
  }

  findById(id: string): User | undefined {
    return this.users.find((item) => item.id === id)
  }

  create(input: CreateUserDto): User {
    const user: User = {
      id: String(this.nextId++),
      name: input.name,
      email: input.email,
      role: input.role ?? 'member'
    }

    this.users.push(user)
    return user
  }
}