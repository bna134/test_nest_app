import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtStrategy } from './jwt.strategy';
import { AuthGuard } from './auth.guard';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthService, UsersService, JwtStrategy, AuthGuard],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
