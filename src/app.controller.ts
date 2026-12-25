import { Controller, Get } from '@nestjs/common'

@Controller()
export class AppController {
  @Get('health')
  health() {
    return { status: 'ok', service: 'workhub', timestamp: new Date().toISOString() }
  }

  @Get('version')
  version() {
    return {
      app: 'workhub', version: '0.1.0'
    }
  }
}