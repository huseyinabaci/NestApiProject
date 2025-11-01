import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, Min, Length } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Mouse' })
  @IsNotEmpty()
  @Length(2, 100)
  name: string;

  @ApiProperty({ example: 199.99 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  userId: number;
}
