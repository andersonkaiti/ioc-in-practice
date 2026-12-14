import fastify from 'fastify'
import { errorHandler } from './error-handler.ts'
import { placeOrderRoute } from './routes/place-order.ts'

export const app = fastify()

app.register(placeOrderRoute)

app.setErrorHandler(errorHandler)
