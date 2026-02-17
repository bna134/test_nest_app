import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ArticleModule } from './article/article.module';
import { PassportModule } from '@nestjs/passport';
import { Article, User } from './entities';
import { CustomRedisModule } from './redis/redis.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'postgres',
      port: 5432,
      username: `postgres`,
      password: `password123`,
      database: `postgres`,
      entities: [User, Article],
      synchronize: false
    }),
    UsersModule,
    AuthModule,
    ArticleModule,
    PassportModule,
    CustomRedisModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
