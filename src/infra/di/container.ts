import '@infra/database/repositories/dynamo-order-repository.ts'
import '@infra/http/gateways/log-gateway.ts'
import '@infra/http/gateways/ses-gateway.ts'
import '@infra/http/gateways/sqs-gateway.ts'
import { Registry } from '@shared/di/registry.ts'

export const container = Registry.getInstance()
