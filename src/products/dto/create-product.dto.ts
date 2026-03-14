import { IsNumber, IsString, IsUrl, IsOptional } from 'class-validator';

export class CreateProductDto {
	@IsString()
	name!: string;

	@IsString()
	description!: string;

	@IsNumber()
	price!: number;

	@IsOptional()
	@IsNumber()
	stock?: number;

	@IsOptional()
	@IsUrl()
	imageUrl?: string;
}
