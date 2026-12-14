import { SendMessageCommand, SQSClient } from '@aws-sdk/client-sqs'
import { IQueueGateway } from '@domain/gateways/queue-gateway.ts'
import { env } from '@shared/config/env.ts'
import { Injectable } from '@shared/di/injectable.ts'

@Injectable()
export class SQSGateway extends IQueueGateway {
  private readonly sqsClient = new SQSClient({ region: env.REGION })

  async publishMessage(message: Record<string, unknown>): Promise<void> {
    const command = new SendMessageCommand({
      QueueUrl: env.QUEUE_URL,
      MessageBody: JSON.stringify(message),
    })

    await this.sqsClient.send(command)
  }
}
