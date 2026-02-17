import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersRepository } from './users.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../entities';

@Module({
  imports: [TypeOrmModule.forFeature([UsersRepository, User])],
  providers: [UsersService, UsersRepository],
  controllers: [],
  exports: [UsersService, UsersRepository]
})
export class UsersModule {}
