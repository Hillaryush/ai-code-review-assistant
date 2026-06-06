import { IsString, IsArray, IsOptional, IsEnum, IsUUID } from 'class-validator';
import { ReviewTemplate } from '../entities/review.entity';

export class CreateReviewDto {
  @IsOptional() @IsString() title?: string;
  @IsEnum(ReviewTemplate) template: ReviewTemplate;
  @IsArray() @IsUUID('4', { each: true }) fileIds: string[];
  @IsOptional() @IsUUID() providerId?: string;
}
