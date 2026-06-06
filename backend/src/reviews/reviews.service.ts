import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Review } from './entities/review.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { FilesService } from '../files/files.service';
import { AiService } from '../ai/ai.service';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review) private repo: Repository<Review>,
    private filesService: FilesService,
    private aiService: AiService,
  ) {}

  findAll(projectId: string, search?: string) {
    const where: any = { projectId };
    if (search) where.title = ILike(`%${search}%`);
    return this.repo.find({ where, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string) {
    const review = await this.repo.findOne({ where: { id } });
    if (!review) throw new NotFoundException();
    return review;
  }

  async create(projectId: string, dto: CreateReviewDto, userId: string) {
    const fileContents = await Promise.all(
      dto.fileIds.map((id) => this.filesService.getContent(id, userId)),
    );
    const result = await this.aiService.runReview(fileContents, dto.template, dto.providerId, userId);
    const review = this.repo.create({
      title: dto.title || `${dto.template} review`,
      template: dto.template,
      summary: result.summary,
      issues: result.issues,
      recommendations: result.recommendations,
      fileIds: dto.fileIds,
      projectId,
    });
    return this.repo.save(review);
  }
}