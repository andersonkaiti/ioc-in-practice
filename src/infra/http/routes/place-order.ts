import { PlaceOrderUseCase } from '@application/use-cases/place-order.ts'
import { DynamoOrdersRepository } from '@infra/database/repositories/dynamo-order-repository.ts'
import type { FastifyInstance } from 'fastify'
import { SESGateway } from '../gateways/ses-gateway.ts'
import { SQSGateway } from '../gateways/sqs-gateway.ts'

export function placeOrderRoute(app: FastifyInstance) {
  app.post('/orders', async (_request, reply) => {
    const dynamoOrdersRepository = new DynamoOrdersRepository()
    const sqsGateway = new SQSGateway()
    const sesGateway = new SESGateway()

    const placeOrder = new PlaceOrderUseCase(
      dynamoOrdersRepository,
      sqsGateway,
      sesGateway,
    )

    const { orderId } = await placeOrder.execute({
      customerEmail: 'anderkaiti@gmail.com',
      amount: Math.ceil(Math.random() * 1_000),
    })

    reply.status(201).send({ orderId })
  })
}
