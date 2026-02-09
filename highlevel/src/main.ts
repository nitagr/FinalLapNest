import { NestFactory } from '@nestjs/core';
import { HighlevelModule } from './highlevel.module';

async function bootstrap() {
  const app = await NestFactory.create(HighlevelModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
