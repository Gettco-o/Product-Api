import { Body, Controller, Delete, Get, HttpException, HttpStatus, NotFoundException, Param, Patch, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { DeleteProductDto } from './dto/delete-product.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('products')
@UseGuards(JwtAuthGuard)
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  async create(@Body() createProductDto: CreateProductDto, @Req() req: { user?: { id?: number; userId?: number } }) {
    try {
      const authenticatedUser = req.user;
      const ownerId = authenticatedUser?.id ?? authenticatedUser?.userId;

      if (!ownerId) {
        throw new UnauthorizedException('Authenticated user not found');
      }

      const product = await this.productsService.create(createProductDto, ownerId);
      return { success: true, data: product };
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll() {
    const products = await this.productsService.findAll();
    return { success: true, data: products };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const product = await this.productsService.findOne(+id);
      return { success: true, data: product };
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw new HttpException({ success: false, message: err.message }, HttpStatus.NOT_FOUND);
      }
      throw err;
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    try {
      const product = await this.productsService.update(+id, updateProductDto);
      return { success: true, data: product };
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw new HttpException({ success: false, message: err.message }, HttpStatus.NOT_FOUND);
      }
      throw err;
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Body() _body?: DeleteProductDto) {
    try {
      await this.productsService.remove(+id);
      return { success: true };
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw new HttpException({ success: false, message: err.message }, HttpStatus.NOT_FOUND);
      }
      throw err;
    }
  }
}
