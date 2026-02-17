import { Inject, Injectable, Scope } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Article, User } from '../entities';
import { ArticlesRepository } from './article.repository';
import { CreateArticleDto, UpdateArticleDto } from '../dto';
import { RedisService } from '../redis/redis.service';
import { REQUEST } from '@nestjs/core';
import { Request } from 'express';

@Injectable({ scope: Scope.REQUEST })
export class ArticleService {
  constructor(
    @InjectRepository(ArticlesRepository)
    private articlesRepository: ArticlesRepository,
    private redisService: RedisService,
    @Inject(REQUEST) private readonly request: Request
  ) {}

  async getById(articleId: number): Promise<Article | null> {
    try{
        const cached = await this.redisService.get((this.request.user as any)?.userId as string);
        if(cached) {
            return JSON.parse(cached);
        } else {
            const article = await this.articlesRepository.getArticleById(articleId);
            await this.redisService.set((this.request.user as any)?.userId as string, JSON.stringify(article));
            return article;
        };
        } catch(error) {
            throw error;
        }
    }

   async getAll(
    pagination?: {take?: number, skip?: number},
    filter?: {author?: User}
    ): Promise<{data: Article[], count: number}> {
    try{
        const cached = await this.redisService.get((this.request.user as any)?.userId as string)
        if(cached) {
            return JSON.parse(cached);
        } else {
            const articles = await this.articlesRepository.findAllArticles(pagination, filter);
            await this.redisService.set((this.request.user as any)?.userId as string, JSON.stringify(articles));
            return articles;
        }
    } catch(error) {
        throw error;
    }
   }

   async create(data: CreateArticleDto): Promise<Article> {
    try {
        const cached = await this.redisService.get((this.request.user as any)?.userId as string)
        if(cached) {
            await this.redisService.del((this.request.user as any)?.userId as string)
        }
        return await this.articlesRepository.createArticle(data);
    } catch(error) {
        throw error;
    }
   }

   async update(articleId: number, data: UpdateArticleDto): Promise<Article> {
    try {
        const cached = await this.redisService.get((this.request.user as any)?.userId as string)
        if(cached) {
            await this.redisService.del((this.request.user as any)?.userId as string)
        }
        return await this.articlesRepository.updateArticle(articleId, data);
    } catch(error) {
        throw error;
    }
   }
}
