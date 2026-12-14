import { Order } from '@domain/entities/order.ts'
import { DynamoOrdersRepository } from '@infra/database/repositories/dynamo-order-repository.ts'
import { SESGateway } from '@infra/http/gateways/ses-gateway.ts'
import { SQSGateway } from '@infra/http/gateways/sqs-gateway.ts'

interface IPlaceOrderInputDTO {
  customerEmail: string
  amount: number
}

interface IPlaceOrderOutputDTO {
  orderId: string
}

export class PlaceOrderUseCase {
  async execute({
    customerEmail,
    amount,
  }: IPlaceOrderInputDTO): Promise<IPlaceOrderOutputDTO> {
    const order = new Order({
      customerEmail,
      amount,
    })

    const dynamoOrdersRepository = new DynamoOrdersRepository()
    const sqsGateway = new SQSGateway()
    const sesGateway = new SESGateway()

    await dynamoOrdersRepository.create(order)

    await sqsGateway.publishMessage({
      orderId: order.id,
    })

    await sesGateway.sendEmail({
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
