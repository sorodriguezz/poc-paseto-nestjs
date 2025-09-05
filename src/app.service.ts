import { Injectable } from '@nestjs/common';
import { sign, verify } from 'paseto-ts/v4';
import 'dotenv/config';

type AccessPayload = {
  sub: string;
  roles?: string[];
};

@Injectable()
export class AppService {
  private secret = process.env.PASETO_V4_SECRET!;
  private pub = process.env.PASETO_V4_PUBLIC!;
  private iss = process.env.PASETO_ISS!;
  private aud = process.env.PASETO_AUD!;
  private ttl = process.env.PASETO_ACCESS_TTL ?? '10m';

  signAccessToken(payload: AccessPayload): string {
    return sign(this.secret, payload, {
      footer: undefined,
      assertion: undefined,
      addIat: true,
      addExp: true,
      maxDepth: 32,
      maxKeys: 128,
      validatePayload: true,
    });
  }

  verifyAccessToken<T extends object = AccessPayload>(token: string): T {
    const { payload } = verify<T>(this.pub, token, {
      assertion: undefined,
      maxDepth: 32,
      maxKeys: 128,
      validatePayload: true,
    });

    return payload;
  }
}
