import { IsNumber, IsString, IsUrl } from "class-validator";

export class CreateProductDto {
	@IsString() name;
	@IsString() description;
	@IsNumber() price;
	@IsUrl() imageUrl;
}
