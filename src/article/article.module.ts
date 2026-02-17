import { Module } from '@nestjs/common';
import { ArticleController } from './article.controller';
import { ArticleService } from './article.service';
import { UsersModule } from '../users/users.module';
import { ArticlesRepository } from './article.repository';
import { UsersService } from '../users/users.service';
import { UsersRepository } from '../users/users.repository';
import { PassportModule } from '@nestjs/passport';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Article, User } from '../entities';
import { JwtModule } from '@nestjs/jwt';
import { CustomRedisModule } from '../redis/redis.module';

@Module({
  imports: [
    UsersModule, 
    AuthModule,
    TypeOrmModule.forFeature([UsersRepository, ArticlesRepository, User, Article]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: 'secret',
      signOptions: { expiresIn: '100000000s' }
    }),
    CustomRedisModule
  ],
  controllers: [ArticleController],
  providers: [ArticleService, UsersService, ArticlesRepository, UsersRepository],
})
export class ArticleModule {}
