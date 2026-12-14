import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses'
import { env } from '@shared/config/env.ts'

interface ISendEmailParams {
  from: string
  to: string[]
  subject: string
  html: string
}

export class SESGateway {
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
