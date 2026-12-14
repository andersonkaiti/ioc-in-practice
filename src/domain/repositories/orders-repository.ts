import type { Order } from '@domain/entities/order.ts'

export abstract class IOrdersRepository {
  abstract create(data: Order): Promise<void>
}
