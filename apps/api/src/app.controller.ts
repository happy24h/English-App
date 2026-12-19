import { Controller, Get } from '@nestjs/common';
import type { HealthResponse } from '@english-app/shared';

@Controller()
export class AppController {
  @Get('health')
  health(): HealthResponse {
    return {
      status: 'ok',
      service: 'english-app-api',
      timestamp: new Date().toISOString(),
    };
  }
}
