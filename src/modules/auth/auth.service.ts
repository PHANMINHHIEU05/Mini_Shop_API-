import { Injectable } from '@nestjs/common';
import { Request } from 'express';
import { ADMIN_USERNAMES } from '../../shared/constants/app.constants';
import { SessionUser } from '../../shared/interfaces/session-user.interface';
import {
  destroySession,
  regenerateSession,
  saveSession,
} from '../../shared/utils/session.util';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  getLoginInfo(currentUser?: SessionUser) {
    return {
      message: currentUser
        ? `Bạn đã đăng nhập với tài khoản ${currentUser.username}.`
        : 'Gửi POST /login với body { "username": "your-name" } để đăng nhập.',
      authenticated: Boolean(currentUser),
      currentUser: currentUser ?? null,
      adminHint: 'Đăng nhập với username "admin" để có quyền quản trị.',
    };
  }

  async login(req: Request, payload: LoginDto): Promise<SessionUser> {
    await regenerateSession(req);

    const normalizedUsername = payload.username.trim();
    const user: SessionUser = {
      username: normalizedUsername,
      loginTime: new Date().toISOString(),
      isAdmin: ADMIN_USERNAMES.includes(normalizedUsername.toLowerCase()),
    };

    req.session.user = user;
    req.session.profileVisitCount = 0;
    req.session.cart = [];

    await saveSession(req);

    return user;
  }

  async logout(req: Request): Promise<void> {
    await destroySession(req);
  }
}
