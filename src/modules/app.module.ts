import { Module } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { UsersModule } from './users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [],
  providers: [UsersModule],
})
export class AppModule {}
