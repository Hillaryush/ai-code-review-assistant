import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from '../database/entities/project.entity';
import { CreateProjectDto } from './dto/create-project.dto';

@Injectable()
export class ProjectsService {
  constructor(@InjectRepository(Project) private repo: Repository<Project>) {}

  findAll(userId: string) {
    return this.repo.find({ where: { userId }, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string, userId: string) {
    const project = await this.repo.findOne({ where: { id }, relations: ['files'] });
    if (!project) throw new NotFoundException();
    if (project.userId !== userId) throw new ForbiddenException();
    return project;
  }

  create(dto: CreateProjectDto, userId: string) {
    const project = this.repo.create({ ...dto, userId });
    return this.repo.save(project);
  }

  async remove(id: string, userId: string) {
    const project = await this.findOne(id, userId);
    await this.repo.remove(project);
  }
}
