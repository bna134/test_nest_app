import { Test, TestingModule } from '@nestjs/testing';
import { ArticleController } from './article.controller';
import { ArticleService } from './article.service';
import { CreateArticleDto, UpdateArticleDto} from '../dto'
import { AuthService } from '../auth/auth.service';
import { AuthGuard } from '../auth/auth.guard';

describe('ArticleController', () => {
  let controller: ArticleController;
  let spyService: ArticleService;
  let authService: AuthService;
  const ApiServiceProvider = {
      provide: ArticleService,
      useFactory: () => ({
        getArticle: jest.fn(() => []),
        createArticle: jest.fn(() => []),
        getArticles: jest.fn(() => { }),
        updateArticle: jest.fn(() => { })
  })}

  const AuthServiceProvider = {
      provide: AuthService,
        useFactory: () => ({
          signUp: jest.fn(() => []),
          signIn: jest.fn(() => []),
  })}

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ArticleController],
      providers: [ArticleService, ApiServiceProvider, AuthGuard]
    }).compile();

    controller = module.get<ArticleController>(ArticleController);
    spyService = module.get<ArticleService>(ArticleService);
    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it("calling createArticle method", () => {
    const dtoUser = {
        email: "asdf@mail.ru",
        name: "petr",
        password: "12345"
      }
    authService.signUp({
      password: dtoUser.password, 
      email: dtoUser.email, 
      name: dtoUser.name})
    authService.signIn({
      email: dtoUser.email,
      password: dtoUser.password
    })
    const dto = new CreateArticleDto();
    controller.createArticle(dto);
    expect(spyService.create).toHaveBeenCalled();
    expect(spyService.create).toHaveBeenCalledWith(dto);
  })

  it("calling updateArticle method", () => {
    const dtoUser = {
        email: "asdf@mail.ru",
        name: "petr",
        password: "12345"
      }
    authService.signUp({
      password: dtoUser.password, 
      email: dtoUser.email, 
      name: dtoUser.name})
    authService.signIn({
      email: dtoUser.email,
      password: dtoUser.password
    })
    const dto = new CreateArticleDto();
    const updateDto = new UpdateArticleDto();
    let id;
    controller.createArticle(dto).then(value=> {
      id=value.id
      controller.updateArticle(id, updateDto)
          expect(spyService.update).toHaveBeenCalled();
          expect(spyService.update).toHaveBeenCalledWith(dto);
    })
  })

  it("calling getAllArticles method", () => {
    controller.getArticles();
    expect(spyService.getAll).toHaveBeenCalled();
  })

  it("calling fetArticle method", () => {
    const dto = new CreateArticleDto();
    let id;
    controller.createArticle(dto).then(value=> {
      id=value.id
      controller.getArticle(id)
      expect(spyService.getById).toHaveBeenCalled();
    })
  })
});
