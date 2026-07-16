import { IsArray, IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsString()
  @IsNotEmpty()
  city: string;

  @IsString()
  @IsNotEmpty()
  price: string;

  @IsString()
  @IsOptional()
  unit = 'کیلوگرم';

  @IsString()
  @IsNotEmpty()
  seller: string;

  @IsBoolean()
  @IsOptional()
  verified = false;

  @IsString()
  @IsOptional()
  minOrder = 'توافقی';

  @IsString()
  @IsOptional()
  image = '📦';

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags: string[] = [];
}
