import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb'
import type { Order } from '@domain/entities/order.ts'
import { ILogGateway } from '@domain/gateways/log-gateway.ts'
import { IOrdersRepository } from '@domain/repositories/orders-repository.ts'
import { env } from '@shared/config/env.ts'
import { Injectable } from '@shared/di/injectable.ts'

@Injectable()
export class DynamoOrdersRepository extends IOrdersRepository {
  private readonly database = DynamoDBDocumentClient.from(
    new DynamoDBClient({ region: env.REGION }),
  )

  constructor(private readonly logGateway: ILogGateway) {
    super()
  }

  async create(order: Order): Promise<void> {
    const command = new PutCommand({
      TableName: env.ORDERS_TABLE,
      Item: order,
    })

    await this.logGateway.log({ ...order })

    await this.database.send(command)
  }
}
