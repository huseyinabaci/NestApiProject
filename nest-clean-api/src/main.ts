import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './common/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger Config
  const config = new DocumentBuilder()
    .setTitle('Nest Clean Architecture API')
    .setDescription('TypeORM + PostgreSQL + Clean Architecture örnek API')
    .setVersion('1.0')
    .addTag('users')
    .build();

  // ✅ Global ValidationPipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,            // DTO'da tanımlı olmayan alanları siler
      forbidNonWhitelisted: true, // DTO'da olmayan alan gönderilirse hata verir
      transform: true,            // class-transformer kullanarak tip dönüşümü yapar
    }),
  );

  console.log('✅ ValidationPipe aktif');

    // ✅ Global Exception Filter
  app.useGlobalFilters(new HttpExceptionFilter());

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
  console.log('🚀 Server is running on http://localhost:3000');
  console.log('📘 Swagger: http://localhost:3000/api');
}
bootstrap();
