import { Controller, HttpCode, HttpStatus, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';
import { RefreshTokenGuard } from './guard/refresh-token/refresh-token.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @UseGuards(AuthGuard('local'))
  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Request() req) {
    const token = await this.authService.login(req.user.id)

    return { user: req.user, token };
  }


  @UseGuards(RefreshTokenGuard)
  @Post("refresh")
  async refresh(@Request() req) {
   const token =  this.authService.refreshToken(req.user.id)
   //return token
    return token
  }
}
