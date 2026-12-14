import { PlaceOrderUseCase } from '@application/use-cases/place-order.ts'
import { container } from '@infra/di/container.ts'
import type { FastifyInstance } from 'fastify'

export function placeOrderRoute(app: FastifyInstance) {
  app.post('/orders', async (_request, reply) => {
    const placeOrder = container.resolve(PlaceOrderUseCase)

    const { orderId } = await placeOrder.execute({
      customerEmail: 'anderkaiti@gmail.com',
      amount: Math.ceil(Math.random() * 1_000),
    })

    reply.status(201).send({ orderId })
  })
}
