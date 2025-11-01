import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './domain/user.entity';
import { UserController } from './interfaces/user.controller';
import { UserService } from './application/user.service';
import { UserRepository } from './infrastructure/typeorm/user.repository';
import { Product } from './domain/product.entity';
import { ProductController } from './interfaces/product.controller';
import { ProductRepository } from './infrastructure/typeorm/product.repository';
import { ProductService } from './application/product.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Aa12345!',
      database: 'nest_clean_db',
      entities: [User, Product],
      synchronize: true, // dev ortamı için, prod’da false
    }),
    TypeOrmModule.forFeature([User, Product]),
  ],
  controllers: [UserController, ProductController],
  providers: [UserRepository, ProductRepository, UserService, ProductService],
})
export class AppModule {}
