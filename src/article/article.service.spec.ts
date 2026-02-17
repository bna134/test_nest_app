import { Test, TestingModule } from '@nestjs/testing';
import { ArticleService } from './article.service';
import { CreateArticleDto, UpdateArticleDto } from '../dto';


describe('ArticleService', () => {
  let service: ArticleService;
  class ApiServiceMock {
  create(dto: any) {
     return [];
  }
  getAll() {
    return [];
  }
  update(id: string, dto: any) {
    return [];
  }
}

  beforeEach(async () => {
    const ApiServiceProvider = {
      provide: ArticleService,
      useClass: ApiServiceMock,
    }
    const module: TestingModule = await Test.createTestingModule({
      providers: [ArticleService, ApiServiceProvider],
    }).compile();

    service = module.get<ArticleService>(ArticleService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call create method with expected params', async () => {
    const createArticleSpy = jest.spyOn(service, 'create');
    const dto = new CreateArticleDto();
    service.create(dto)
    expect(createArticleSpy).toHaveBeenCalledWith(dto);
  });

  it('should call getAll method', async () => {
    const findAllArticlesSpy = jest.spyOn(service, 'getAll');
    service.getAll();
    expect(findAllArticlesSpy).toHaveBeenCalled();
  });

  it('should call updateNote method with expected params', async () => {
    const updateArticleSpy = jest.spyOn(service, 'update');
    const id = 1;
    const dto = new UpdateArticleDto();
    service.update(id, dto)
    expect(updateArticleSpy).toHaveBeenCalledWith(id, dto);
  });

});
