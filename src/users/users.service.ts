import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from '../dto';
import { User } from '../entities';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UsersRepository)
    private userRepository: UsersRepository,
  ) {}

  async register(userData: CreateUserDto): Promise<User> {
    try{
        const user = await this.userRepository.createUser({
            email: userData.email,
            name: userData.name,
            password: userData.password
        })
        return user;
        } catch(error) {
            throw error;
        }
    }
   async getUserByEmail(email: string): Promise<User | null> {
    try{
        return await this.userRepository.getUser(email);
    } catch(error) {
        throw error;
    }
   }
}
