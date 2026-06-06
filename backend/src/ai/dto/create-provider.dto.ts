import { IsString, IsBoolean, IsOptional } from 'class-validator';
export class CreateProviderDto {
  @IsString() name: string;
  @IsString() baseUrl: string;
  @IsOptional() @IsString() apiKey?: string;
  @IsString() model: string;
  @IsOptional() @IsBoolean() isDefault?: boolean;
}
