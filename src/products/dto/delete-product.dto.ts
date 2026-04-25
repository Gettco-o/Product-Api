import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class DeleteProductDto {
  @ApiPropertyOptional({ example: '1' })
  @IsOptional()
  @IsString()
  id?: string;
}
