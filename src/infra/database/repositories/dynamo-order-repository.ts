import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb'
import type { Order } from '@domain/entities/order.ts'
import type { IOrdersRepository } from '@domain/repositories/orders-repository.ts'
import { env } from '@shared/config/env.ts'

export class DynamoOrdersRepository implements IOrdersRepository {
  private readonly database = DynamoDBDocumentClient.from(
    new DynamoDBClient({ region: env.REGION }),
  )

  async create(order: Order): Promise<void> {
    const command = new PutCommand({
      TableName: env.ORDERS_TABLE,
      Item: order,
    })

    await this.database.send(command)
  }
}
