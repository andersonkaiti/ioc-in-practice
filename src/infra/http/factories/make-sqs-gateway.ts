import { SQSGateway } from '../gateways/sqs-gateway.ts'

export function makeSQSGateway() {
  return new SQSGateway()
}
