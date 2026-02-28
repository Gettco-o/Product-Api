import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './interfaces/product.interface';

@Injectable()
export class ProductsService {
  private products: Product[] = [];
  private nextId = 1;

  create(createProductDto: CreateProductDto): Product {
    const product: Product = {
      id: this.nextId++,
      name: createProductDto.name,
      description: createProductDto.description,
      price: createProductDto.price,
      imageUrl: createProductDto.imageUrl,
    };

    this.products.push(product);
    return product;
  }

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

  update(id: number, updateProductDto: UpdateProductDto): Product {
    const product = this.findOne(id);
    if (updateProductDto.name !== undefined) product.name = updateProductDto.name;
    if (updateProductDto.description !== undefined) product.description = updateProductDto.description;
    if (updateProductDto.price !== undefined) product.price = updateProductDto.price;
    if (updateProductDto.imageUrl !== undefined) product.imageUrl = updateProductDto.imageUrl;
    return product;
  }

  remove(id: number): Product[] {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    this.products.splice(index, 1);
    return this.products;
  }
}
