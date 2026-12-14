import { randomUUID } from 'node:crypto'

interface IOrderParams {
  customerEmail: string
  amount: number
}

export class Order {
  public readonly id: string
  declare public readonly customerEmail: string
  declare public amount: number

  constructor(params: IOrderParams) {
    Object.assign(this, params)
    this.id = randomUUID()
  }
}
