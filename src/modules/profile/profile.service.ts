import { Injectable } from '@nestjs/common';
import { Request } from 'express';
import { saveSession } from '../../shared/utils/session.util';

@Injectable()
export class ProfileService {
  async getProfile(req: Request) {
    const currentUser = req.session.user!;
    const nextVisitCount = (req.session.profileVisitCount ?? 0) + 1;

    req.session.profileVisitCount = nextVisitCount;
    await saveSession(req);

    return {
      username: currentUser.username,
      loginTime: currentUser.loginTime,
      profileVisitCount: nextVisitCount,
      isAdmin: currentUser.isAdmin,
    };
  }
}
