import { Body, Controller, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { ArticleService } from './article.service';
import { User } from '../entities';
import { CreateArticleDto, UpdateArticleDto } from '../dto';
import { AuthGuard } from '../auth/auth.guard';

@Controller('article')
export class ArticleController {
    constructor(private readonly articleService: ArticleService) { }

    @Get('/:id')
    async getArticle(@Param('id') id: number) {
        return await this.articleService.getById(id)
    }
    
    @Get('/')
    async getArticles(
        @Query('skip') skip?: number,
        @Query('take') take?: number,
        @Body('author') author?: User
    ) {
        return await this.articleService.getAll({take, skip}, {author})
    }

    @Post('/')
    @UseGuards(AuthGuard)
    async createArticle(
        @Body() body: CreateArticleDto
    ) {
        return await this.articleService.create(body)
    }

    @Put('/:id')
    @UseGuards(AuthGuard)
    async updateArticle(
        @Param('id') id: number,
        @Body() body: UpdateArticleDto
    ) {
        return await this.articleService.update(id, body)
    }
}


