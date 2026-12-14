import { SESGateway } from '../gateways/ses-gateway.ts'

export function makeSESGateway() {
  return new SESGateway()
}
