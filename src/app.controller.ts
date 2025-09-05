import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AppService } from './app.service.js';
import { PasetoGuard } from './paseto.guard.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('login')
  login() {
    const token = this.appService.signAccessToken({
      sub: 'user-123',
      roles: ['admin'],
    });
    return { token };
  }

  @UseGuards(PasetoGuard)
  @Get('me')
  me(@Req() req: any) {
    return { user: req.user };
  }
}
