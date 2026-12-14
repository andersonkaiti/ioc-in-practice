import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses'
import type {
  IEmailGateway,
  ISendEmailParams,
} from '@domain/gateways/email-gateway.ts'
import { env } from '@shared/config/env.ts'

export class SESGateway implements IEmailGateway {
  private readonly sesClient = new SESClient({ region: env.REGION })

  async sendEmail({
    from,
    to,
    subject,
    html,
  }: ISendEmailParams): Promise<void> {
    const command = new SendEmailCommand({
      Destination: {
        ToAddresses: to,
      },
      Source: from,
      Message: {
        Subject: {
          Charset: 'utf-8',
          Data: subject,
        },
        Body: {
          Html: {
            Charset: 'utf-8',
            Data: html,
          },
        },
      },
    })

    await this.sesClient.send(command)
  }
}
