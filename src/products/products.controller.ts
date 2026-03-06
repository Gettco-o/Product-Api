import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { DeleteProductDto } from './dto/delete-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    try {
      const product = this.productsService.create(createProductDto);
      return { success: true, data: product };
    } catch (err) {
      throw err;
    }
  }

  @Get()
  findAll() {
    const products = this.productsService.findAll();
    return { success: true, data: products };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    try {
      const product = this.productsService.findOne(+id);
      return { success: true, data: product };
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw new HttpException({ success: false, message: err.message }, HttpStatus.NOT_FOUND);
      }
      throw err;
    }
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    try {
      const product = this.productsService.update(+id, updateProductDto);
      return { success: true, data: product };
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw new HttpException({ success: false, message: err.message }, HttpStatus.NOT_FOUND);
      }
      throw err;
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Body() _body?: DeleteProductDto) {
    try {
      this.productsService.remove(+id);
      return { success: true };
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw new HttpException({ success: false, message: err.message }, HttpStatus.NOT_FOUND);
      }
      throw err;
    }
  }
}
