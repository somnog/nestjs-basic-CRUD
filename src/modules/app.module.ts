import { Module } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { UsersModule } from './users/users.module';
import { PostModule } from './post/post.module';

@Module({
  imports: [UsersModule, PostModule],
  controllers: [],
  providers: [UsersModule],
})
export class AppModule {}
