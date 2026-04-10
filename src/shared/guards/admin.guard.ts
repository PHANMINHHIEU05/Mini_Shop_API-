import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const user = request.session?.user;

    if (!user) {
      throw new UnauthorizedException(
        'Bạn cần đăng nhập trước khi truy cập khu vực quản trị.',
      );
    }

    if (!user.isAdmin) {
      throw new ForbiddenException(
        'Tài khoản hiện tại không có quyền quản trị.',
      );
    }

    return true;
  }
}
