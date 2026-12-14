import { PlaceOrderUseCase } from '@application/use-cases/place-order.ts'
import { makeDynamoOrdersRepository } from './make-dynamo-orders-repository.ts'
import { makeSESGateway } from './make-ses-gateway.ts'
import { makeSQSGateway } from './make-sqs-gateway.ts'

export function makePlaceOrderUseCase() {
  return new PlaceOrderUseCase(
    makeDynamoOrdersRepository(),
    makeSQSGateway(),
    makeSESGateway(),
  )
}
