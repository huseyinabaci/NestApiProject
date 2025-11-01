import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductRepository } from '../infrastructure/typeorm/product.repository';
import { UserRepository } from '../infrastructure/typeorm/user.repository';
import { Product } from '../domain/product.entity';
import { CreateProductDto } from 'src/interfaces/dto/create-product.dto';

@Injectable()
export class ProductService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly userRepository: UserRepository,
  ) {}

  async createProduct(data: CreateProductDto): Promise<Product> {
    const user = await this.userRepository.findById(data.userId);
    if (!user) throw new NotFoundException('User not found');

    return this.productRepository.createProduct(data, user);
  }

  async getAllProducts(): Promise<Product[]> {
    return this.productRepository.getAllProducts();
  }
}
