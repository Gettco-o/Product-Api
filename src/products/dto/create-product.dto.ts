import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateProductDto {
	@IsString()
	name!: string;

	@IsString()
	description!: string;

	@IsNumber()
	price!: number;

	@Type(() => Number)
	@IsInt()
	categoryId!: number;

	@IsOptional()
	@IsNumber()
	stock?: number;

	@IsOptional()
	@IsUrl()
	imageUrl?: string;
}
