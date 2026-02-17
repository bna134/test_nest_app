import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('/signUp')
    async signUp(
        @Body('password') password: string,
        @Body('email') email: string,
        @Body('name') name: string
    ) {
       return await this.authService.signUp({email, password, name});
    }

    @Post('/signIn')
    async signIn(
        @Body('password') password: string,
        @Body('email') email: string,
    ) {
        return await this.authService.signIn({email, password});
    }
}
