export interface ISendEmailParams {
  from: string
  to: string[]
  subject: string
  html: string
}

export abstract class IEmailGateway {
  abstract sendEmail(params: ISendEmailParams): Promise<void>
}
