export abstract class ILogGateway {
  abstract log(logMessage: Record<string, unknown>): Promise<void>
}
