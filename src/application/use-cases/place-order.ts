import { randomUUID } from 'node:crypto'
import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses'
import { SendMessageCommand, SQSClient } from '@aws-sdk/client-sqs'
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb'
import { env } from '@shared/config/env.ts'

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
    const orderId = randomUUID()

    const dynamoDBClient = DynamoDBDocumentClient.from(
      new DynamoDBClient({ region: env.REGION }),
    )
    const putItemCommand = new PutCommand({
      TableName: env.ORDERS_TABLE,
      Item: {
        id: orderId,
        email: customerEmail,
        amount,
      },
    })
    await dynamoDBClient.send(putItemCommand)

    const sqsClient = new SQSClient({ region: env.REGION })
    const sendMessageCommand = new SendMessageCommand({
      QueueUrl: env.QUEUE_URL,
      MessageBody: JSON.stringify({ orderId }),
    })
    await sqsClient.send(sendMessageCommand)

    const sesClient = new SESClient({ region: env.REGION })
    const sendEmailCommand = new SendEmailCommand({
      Destination: {
        ToAddresses: [customerEmail],
      },
      Source: 'JStore <anderkaiti@gmail.com>',
      Message: {
        Subject: {
          Charset: 'utf-8',
          Data: `Pedido #${orderId} confirmado!`,
        },
        Body: {
          Html: {
            Charset: 'utf-8',
            Data: `
              <h1>E aí, Anderson?</h1>
              
              <p>Passando aqui só para avisar que o seu pedido já foi confirmado!</p>
              <p>Em breve você receberá a confirmação do pagamento e a nota fiscal no seu e-mail!</p>
            `,
          },
        },
      },
    })
    await sesClient.send(sendEmailCommand)

    return {
      orderId,
    }
  }
}
