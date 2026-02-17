import { IsString, MaxLength, IsObject } from 'class-validator';
import { User } from '../entities';

export class CreateArticleDto {
  @IsString()
  @MaxLength(50)
  title: string;

  @IsString()
  text: string;

  @IsObject()
  author: User
}

export class UpdateArticleDto {
  @IsString()
  @MaxLength(50)
  title?: string;

  @IsString()
  text?: string;

  @IsObject()
  author?: User
}