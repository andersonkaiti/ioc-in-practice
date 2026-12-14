import { ILogGateway } from '@domain/gateways/log-gateway.ts'
import { Injectable } from '@shared/di/injectable.ts'

@Injectable()
export class LogGateway extends ILogGateway {
  async log(logMessage: Record<string, unknown>): Promise<void> {
    console.log(JSON.stringify(logMessage, null, 2))
  }
}
