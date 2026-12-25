import { createApp } from './app.js';

async function bootstrap() {
  const port = Number(process.env['PORT'] ?? 3000)
  const app = await createApp()
  await app.listen(port, '127.0.0.1')
  console.log(`WorkHub 已启动：${await app.getUrl()}`)
}
await bootstrap();
