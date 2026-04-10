import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import {
  THEME_COOKIE_MAX_AGE_MS,
  THEME_COOKIE_NAME,
} from '../../shared/constants/app.constants';
import { isThemeValid } from '../../shared/utils/theme.util';

@Controller()
export class ThemeController {
  @Get('set-theme/:theme')
  setTheme(
    @Param('theme') theme: string,
    @Res({ passthrough: true }) response: Response,
  ) {
    if (!isThemeValid(theme)) {
      throw new BadRequestException('Theme chỉ chấp nhận light hoặc dark.');
    }

    response.cookie(THEME_COOKIE_NAME, theme, {
      maxAge: THEME_COOKIE_MAX_AGE_MS,
      httpOnly: false,
      sameSite: 'lax',
      secure: false,
    });

    return {
      message: `Đã lưu theme ${theme} trong cookie.`,
      theme,
      expiresInMinutes: 10,
    };
  }
}
