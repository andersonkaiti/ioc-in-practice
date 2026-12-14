import 'reflect-metadata'

import { env } from '@shared/config/env.ts'
import { app } from './app.ts'

app.listen({ port: env.PORT, host: '0.0.0.0' }).then(() => {
  console.log(`🚀 Server running at localhost:3000`)
})
