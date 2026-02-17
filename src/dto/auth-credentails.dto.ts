import { MinLength, IsString, MaxLength } from 'class-validator';

export class AuthCredentailsDto {
  @IsString()
  @MaxLength(50)
  email: string;

  @IsString()
  @MinLength(8)
  password: string;
}