import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Injectable()
export class AuthenticatedGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();

    if (request.session?.user) {
      return true;
    }

    if (request.originalUrl.startsWith('/profile')) {
      response.redirect('/login');
      return false;
    }

    throw new UnauthorizedException(
      'Bạn cần đăng nhập để sử dụng chức năng này.',
    );
  }
}
