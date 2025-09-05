import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AppService } from './app.service.js';

@Injectable()
export class PasetoGuard implements CanActivate {
  constructor(private readonly paseto: AppService) {}

  canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest();
    const auth = req.headers['authorization'] as string | undefined;

    if (!auth?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing Bearer token');
    }

    const token = auth.slice('Bearer '.length).trim();
    try {
      const payload = this.paseto.verifyAccessToken(token);
      req.user = payload;
      return true;
    } catch (e: any) {
      throw new UnauthorizedException(e?.message || 'Invalid/expired token');
    }
  }
}
