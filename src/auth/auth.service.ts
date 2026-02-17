import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthCredentailsDto, CreateUserDto } from '../dto';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { User } from '../entities';
import * as bcrypt from 'bcrypt';
import { isArray } from 'class-validator';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validate(email: string, password: string): Promise<User | [null, string]> {
    const user = await this.usersService.getUserByEmail(email);
    if(!user) {
        return [null, 'User not exists, please sign up']
    }
    const match = await bcrypt.compare(password, user.password);
    if(!match) {
        return [null, 'Incorrect password']
    }
    if (user && match) {
        return user;
    }
        return [null, 'Invalid credentials'];
    }

  async signUp(user: CreateUserDto): Promise<void> {
    try{
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(user.password, salt);
        await this.usersService.register({
            ...user,
            password: hashedPassword
        });
    } catch(error) {
        throw error
    }
  }

  async signIn(credentials: AuthCredentailsDto): Promise<{access_token: string}> {
    const user = await this.validate(credentials.email, credentials.password)
    if(isArray(user)) {
        throw new UnauthorizedException(`${user[1]}`);
    }
    const payload = { email: credentials.email };
    return {
        access_token: this.jwtService.sign(payload),
    };
    }
}