import { IsString, IsOptional } from 'class-validator';

export class DeleteProductDto {
  @IsOptional()
  @IsString()
  id?: string;
}
