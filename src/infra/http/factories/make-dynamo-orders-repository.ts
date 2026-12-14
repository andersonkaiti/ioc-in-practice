import { DynamoOrdersRepository } from '@infra/database/repositories/dynamo-order-repository.ts'

export function makeDynamoOrdersRepository() {
  return new DynamoOrdersRepository()
}
