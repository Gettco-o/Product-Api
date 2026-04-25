import { Body, Controller, Delete, Get, HttpException, HttpStatus, NotFoundException, Param, Patch, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { DeleteProductDto } from './dto/delete-product.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('products')
@UseGuards(JwtAuthGuard)
@ApiTags('Products')
@ApiBearerAuth()
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a product' })
  @ApiBody({ type: CreateProductDto })
  @ApiResponse({ status: 201, description: 'Product created successfully' })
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
  @ApiOperation({ summary: 'List all products' })
  @ApiResponse({ status: 200, description: 'Products fetched successfully' })
  async findAll() {
    const products = await this.productsService.findAll();
    return { success: true, data: products };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single product' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Product fetched successfully' })
  @ApiResponse({ status: 404, description: 'Product not found' })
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
  @ApiOperation({ summary: 'Update a product' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateProductDto })
  @ApiResponse({ status: 200, description: 'Product updated successfully' })
  @ApiResponse({ status: 404, description: 'Product not found' })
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
  @ApiOperation({ summary: 'Delete a product' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: DeleteProductDto, required: false })
  @ApiResponse({ status: 200, description: 'Product deleted successfully' })
  @ApiResponse({ status: 404, description: 'Product not found' })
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
