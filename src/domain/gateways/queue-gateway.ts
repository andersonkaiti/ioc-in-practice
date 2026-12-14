export interface IQueueGateway {
  publishMessage(data: Record<string, unknown>): Promise<void>
}
