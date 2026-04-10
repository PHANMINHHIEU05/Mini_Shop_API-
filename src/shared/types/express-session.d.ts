import 'express-session';
import { CartItem } from '../interfaces/cart-item.interface';
import { SessionUser } from '../interfaces/session-user.interface';

declare module 'express-session' {
  interface SessionData {
    user?: SessionUser;
    profileVisitCount?: number;
    cart?: CartItem[];
  }
}
