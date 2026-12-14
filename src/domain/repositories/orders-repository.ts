import type { Order } from '@domain/entities/order.ts'

export interface IOrdersRepository {
  create(data: Order): Promise<void>
}
