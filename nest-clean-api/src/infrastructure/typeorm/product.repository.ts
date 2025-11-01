import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../../domain/product.entity';
import { User } from '../../domain/user.entity';

@Injectable()
export class ProductRepository {
  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>,
  ) {}

  async createProduct(productData: Partial<Product>, user: User): Promise<Product> {
    const product = this.repo.create({ ...productData, User: user });
    return this.repo.save(product);
  }

  async getAllProducts(): Promise<Product[]> {
    return this.repo.find();
  }
}
