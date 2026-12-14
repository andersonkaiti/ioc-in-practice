import { PlaceOrderUseCase } from '@application/use-cases/place-order.ts'
import fastify from 'fastify'
import { errorHandler } from './error-handler.ts'

export const app = fastify()

app.post('/orders', async (_request, reply) => {
  const placeOrder = new PlaceOrderUseCase()

  const { orderId } = await placeOrder.execute({
    customerEmail: 'anderkaiti@gmail.com',
    amount: Math.ceil(Math.random() * 1_000),
  })

  reply.status(201).send({ orderId })
})

app.setErrorHandler(errorHandler)
