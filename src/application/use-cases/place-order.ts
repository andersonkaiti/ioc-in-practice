import { Order } from '@domain/entities/order.ts'
import type { DynamoOrdersRepository } from '@infra/database/repositories/dynamo-order-repository.ts'
import type { SESGateway } from '@infra/http/gateways/ses-gateway.ts'
import type { SQSGateway } from '@infra/http/gateways/sqs-gateway.ts'

interface IPlaceOrderInputDTO {
  customerEmail: string
  amount: number
}

interface IPlaceOrderOutputDTO {
  orderId: string
}

export class PlaceOrderUseCase {
  constructor(
    private readonly dynamoOrdersRepository: DynamoOrdersRepository,
    private readonly sqsGateway: SQSGateway,
    private readonly sesGateway: SESGateway,
  ) {}

  async execute({
    customerEmail,
    amount,
  }: IPlaceOrderInputDTO): Promise<IPlaceOrderOutputDTO> {
    const order = new Order({
      customerEmail,
      amount,
    })

    await this.dynamoOrdersRepository.create(order)

    await this.sqsGateway.publishMessage({
      orderId: order.id,
    })

    await this.sesGateway.sendEmail({
      from: 'JStore <anderkaiti@gmail.com>',
      to: [customerEmail],
      subject: `Pedido #${order.id} confirmado!`,
      html: `
        <h1>E aí, Anderson?</h1>
        
        <p>Passando aqui só para avisar que o seu pedido já foi confirmado!</p>
        <p>Em breve você receberá a confirmação do pagamento e a nota fiscal no seu e-mail!</p>
      `,
    })

    return {
      orderId: order.id,
    }
  }
}
