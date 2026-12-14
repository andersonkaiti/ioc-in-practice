import { IUseCase } from '@application/interfaces/use-case.ts'
import { Order } from '@domain/entities/order.ts'
import { IEmailGateway } from '@domain/gateways/email-gateway.ts'
import { IQueueGateway } from '@domain/gateways/queue-gateway.ts'
import { IOrdersRepository } from '@domain/repositories/orders-repository.ts'
import { Injectable } from '@shared/di/injectable.ts'

interface IPlaceOrderInputDTO {
  customerEmail: string
  amount: number
}

interface IPlaceOrderOutputDTO {
  orderId: string
}

@Injectable()
export class PlaceOrderUseCase
  implements IUseCase<IPlaceOrderInputDTO, IPlaceOrderOutputDTO>
{
  constructor(
    private readonly ordersRepository: IOrdersRepository,
    private readonly queueGateway: IQueueGateway,
    private readonly emailGateway: IEmailGateway,
  ) {}

  async execute({
    customerEmail,
    amount,
  }: IPlaceOrderInputDTO): Promise<IPlaceOrderOutputDTO> {
    const order = new Order({
      customerEmail,
      amount,
    })

    await this.ordersRepository.create(order)

    await this.queueGateway.publishMessage({
      orderId: order.id,
    })

    await this.emailGateway.sendEmail({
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
