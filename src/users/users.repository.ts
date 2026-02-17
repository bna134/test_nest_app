import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserDto } from '../dto';
import { InjectRepository } from '@nestjs/typeorm';

export class UsersRepository extends Repository<User> {
  constructor(
    @InjectRepository(User)
    repository: Repository<User>
  ) {
    super(repository.target, repository.manager, repository.queryRunner);
  }

  async getUser(email: string): Promise<User | null> {
    const user = await this.findOneBy({email});
    return user;
  }

  async createUser(userData: CreateUserDto): Promise<User> {
    try {
      const savedUser = await this.create(userData);
      await this.save(savedUser);
      return savedUser;
    } catch (error) {
      throw error;
    }
  }
}