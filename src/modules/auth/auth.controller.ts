import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { SESSION_COOKIE_NAME } from '../../shared/constants/app.constants';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('login')
  getLoginInfo(@Req() req: Request) {
    return this.authService.getLoginInfo(req.session.user);
  }

  @Post('login')
  async login(@Body() body: LoginDto, @Req() req: Request) {
    const user = await this.authService.login(req, body);

    return {
      message: 'Đăng nhập thành công.',
      user,
      sessionId: req.sessionID,
    };
  }

  @Get('logout')
  async logoutByGet(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.logout(req, res);
  }

  @Post('logout')
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const username = req.session.user?.username ?? null;

    await this.authService.logout(req);
    res.clearCookie(SESSION_COOKIE_NAME);

    return {
      message: 'Đăng xuất thành công.',
      username,
    };
  }
}
