export abstract class IQueueGateway {
  abstract publishMessage(data: Record<string, unknown>): Promise<void>
}
