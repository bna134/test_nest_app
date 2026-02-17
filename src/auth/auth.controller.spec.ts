import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let spyService: AuthService;
    const ApiServiceProvider = {
        provide: AuthService,
        useFactory: () => ({
          signUp: jest.fn(() => []),
          signIn: jest.fn(() => []),
    })}

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [AuthService, ApiServiceProvider]
    }).compile();

    controller = module.get<AuthController>(AuthController);
    spyService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it("calling signUp method", () => {
      const dto = {
        email: "asdf@mail.ru",
        name: "petr",
        password: "12345"
      }
      controller.signUp(dto.password, dto.email, dto.name)
      expect(spyService.signUp).toHaveBeenCalled();
    })

    it("calling signIn method", () => {
      const dto = {
        email: "asdf@mail.ru",
        password: "12345"
      }
      controller.signIn(dto.password, dto.email)
      expect(spyService.signIn).toHaveBeenCalled();
    })

});
