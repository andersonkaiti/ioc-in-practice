import type { FastifyInstance } from 'fastify'
import { makePlaceOrderUseCase } from '../factories/make-place-order-use-case.ts'

export function placeOrderRoute(app: FastifyInstance) {
  app.post('/orders', async (_request, reply) => {
    const placeOrder = makePlaceOrderUseCase()

    const { orderId } = await placeOrder.execute({
      customerEmail: 'anderkaiti@gmail.com',
      amount: Math.ceil(Math.random() * 1_000),
    })

    reply.status(201).send({ orderId })
  })
}
