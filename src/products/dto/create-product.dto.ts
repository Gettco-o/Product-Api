import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateProductDto {
	@ApiProperty({ example: 'Wireless Mouse' })
	@IsString()
	name!: string;

	@ApiProperty({ example: 'Ergonomic mouse with USB receiver' })
	@IsString()
	description!: string;

	@ApiProperty({ example: 49.99 })
	@IsNumber()
	price!: number;

	@ApiProperty({ example: 1 })
	@Type(() => Number)
	@IsInt()
	categoryId!: number;

	@ApiPropertyOptional({ example: 20 })
	@IsOptional()
	@IsNumber()
	stock?: number;

	@ApiPropertyOptional({ example: 'https://example.com/mouse.jpg' })
	@IsOptional()
	@IsUrl()
	imageUrl?: string;
}
