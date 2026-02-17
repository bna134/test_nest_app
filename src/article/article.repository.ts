import { Repository } from 'typeorm';
import { CreateArticleDto, UpdateArticleDto } from '../dto';
import { Article, User } from '../entities';
import { InjectRepository } from '@nestjs/typeorm';

export class ArticlesRepository extends Repository<Article> {
  constructor(
      @InjectRepository(Article)
      repository: Repository<Article>
    ) {
      super(repository.target, repository.manager, repository.queryRunner);
    }

  async getArticleById(id: number): Promise<Article | null> {
    const article = await this.findOneBy({id});
    return article;
  }

  async findAllArticles(
    pagination?: {take?: number, skip?: number},
    filter?: {author?: User}
    ): Promise<{data: Article[], count: number}> {
        const take = pagination?.take || 10
        const skip = pagination?.skip || 0
        try{
            const [result, total] = await this.findAndCount(
            {
                where: {author: filter?.author},
                take: take,
                skip: skip
            }
            );
            return {
                data: result,
                count: total
            }
        } catch(error) {
            throw error
        }
    }

  async createArticle(articleData: CreateArticleDto): Promise<Article> {
    try {
      const article = this.create(articleData)
      const savedArticle = await this.save(article);
      return savedArticle
    } catch (error) {
        throw error
    }
  }

  async updateArticle(articleId: number, data: UpdateArticleDto): Promise<Article> {
    try{
        return (await this.update(articleId, data)).raw
    } catch(error) {
        throw error;
    }
  }
}