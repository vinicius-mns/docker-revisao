import { createApp } from './app.ts'
import { env } from './config/env.ts'
import { connectDb, disconnectDb } from './config/db.ts'

try {
  await connectDb()
} catch (err) {
  console.error('Falha ao conectar no MongoDB:', err)
  process.exit(1)
}

const server = createApp().listen(env.PORT, () => {
  console.log(`API rodando na porta ${env.PORT}`)
})

const shutdown = async (signal: NodeJS.Signals) => {
  console.log(`Encerrando servidor (${signal})...`)

  await new Promise<void>((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve())
  })
  await disconnectDb()
  process.exit(0)
}

process.on('SIGINT', () => void shutdown('SIGINT'))
process.on('SIGTERM', () => void shutdown('SIGTERM'))
