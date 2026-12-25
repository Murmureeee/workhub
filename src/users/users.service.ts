import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { CreateUserDto, User } from "./users.schema.js";

@Injectable()
export class UsersService {
  private readonly users: User[] = [
    { id: '1', name: 'Lin', email: 'lin@workhub.local', role: 'agent' },
    { id: '2', name: 'Mei', email: 'mei@workhub.local', role: 'member' },
  ]

  private nextId = 3

  /**
   * 查询所有用户
   * @returns 所有用户
   */
  findAll(): User[] {
    return [...this.users]
  }

  /**
   * 根据编号查询用户
   * @param id 用户编号
   * @returns 用户
   */
  findOne(id: string): User | undefined {
    return this.users.find((item) => item.id === id)
  }

  /**
   * 根据编号查询用户，若不存在则抛出异常
   * @param id 用户编号
   * @returns 用户
   */
  findOneOrThrow(id: string): User {
    const user = this.findOne(id)
    if (!user) {
      throw new NotFoundException(`找不到编号为 ${id} 的用户`)
    }
    return user
  }

  /**
   * 创建用户
   * @param dto 创建用户的输入数据
   * @returns 创建的用户
   */
  create(dto: CreateUserDto): User {
    const duplicated = this.users.some((user) => user.email === dto.email)
    if (duplicated) {
      throw new ConflictException(`邮箱 ${dto.email} 已被注册`)
    }

    const user: User = {
      id: String(this.nextId++),
      name: dto.name,
      email: dto.email,
      role: dto.role
    }

    this.users.push(user)
    return user
  }
}