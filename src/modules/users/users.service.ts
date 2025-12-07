import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async list() {
    const users = await this.prisma.user.findMany();
    return users;
  }

  async create(data: CreateUserDto) {
    const newUser = await this.prisma.user.create({
      data,
    });
    return newUser;
  }
}
