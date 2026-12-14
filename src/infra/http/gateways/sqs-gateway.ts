import { SendMessageCommand, SQSClient } from '@aws-sdk/client-sqs'
import type { IQueueGateway } from '@domain/gateways/queue-gateway.ts'
import { env } from '@shared/config/env.ts'

export class SQSGateway implements IQueueGateway {
  private readonly sqsClient = new SQSClient({ region: env.REGION })

  async publishMessage(message: Record<string, unknown>): Promise<void> {
    const command = new SendMessageCommand({
      QueueUrl: env.QUEUE_URL,
      MessageBody: JSON.stringify(message),
    })

    await this.sqsClient.send(command)
  }
}
