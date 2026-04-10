import { Controller, Get, Req } from '@nestjs/common';
import { Request } from 'express';
import { APP_TITLE, THEME_COOKIE_NAME } from './shared/constants/app.constants';
import { getThemeFromCookie } from './shared/utils/theme.util';

@Controller()
export class AppController {
  @Get()
  getHome(@Req() req: Request) {
    const theme = getThemeFromCookie(req.cookies?.[THEME_COOKIE_NAME]);
    const currentUser = req.session.user;

    return {
      title: APP_TITLE,
      theme,
      authenticated: Boolean(currentUser),
      message: currentUser
        ? `Xin chào, ${currentUser.username}`
        : 'Bạn chưa đăng nhập',
      loginTime: currentUser?.loginTime ?? null,
      endpoints: {
        theme: 'GET /set-theme/:theme',
        loginInfo: 'GET /login',
        login: 'POST /login',
        profile: 'GET /profile',
        logout: 'GET /logout hoặc POST /logout',
        products: 'GET /products',
        cart: 'GET /cart, POST /cart/items',
        admin: 'GET /admin, CRUD /admin/products',
      },
    };
  }
}
