import type { FastifyReply, FastifyRequest } from 'fastify'

export function errorHandler(
  error: Error,
  _request: FastifyRequest,
  reply: FastifyReply,
) {
  console.log(error)

  return reply.status(500).send({
    message: 'Internal server error',
  })
}
