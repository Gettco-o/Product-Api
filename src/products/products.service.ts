import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { UsersService } from '../users/users.service';
import { CategoriesService } from '../categories/categories.service';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    private usersService: UsersService,
    private categoriesService: CategoriesService,
  ) {}

  async create(createProductDto: CreateProductDto, ownerId?: number): Promise<Product> {
    const { categoryId, ...productData } = createProductDto;
    const category = await this.categoriesService.findOne(categoryId);
    const product = this.productsRepository.create({
      ...productData,
      category,
    });

    if (ownerId) {
      const owner = await this.usersService.findOne(ownerId);
      if (owner) product.owner = owner as any;
    }

    return this.productsRepository.save(product);
  }

  findAll(): Promise<Product[]> {
    return this.productsRepository.find({ relations: ['owner', 'category'] });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { id }, relations: ['owner', 'category'] });
    if (!product) throw new NotFoundException(`Product with id ${id} not found`);
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);
    const { categoryId, ...productData } = updateProductDto;

    if (categoryId !== undefined) {
      product.category = await this.categoriesService.findOne(categoryId);
    }

    Object.assign(product, productData);
    return this.productsRepository.save(product);
  }

  async remove(id: number): Promise<void> {
    const res = await this.productsRepository.delete(id);
    if (res.affected === 0) throw new NotFoundException(`Product with id ${id} not found`);
  }
}
