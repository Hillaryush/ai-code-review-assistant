import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Project } from '../../database/entities/project.entity';

export enum ReviewTemplate { SECURITY='security', PERFORMANCE='performance', CODE_QUALITY='code_quality' }
export enum Severity { CRITICAL='critical', HIGH='high', MEDIUM='medium', LOW='low' }

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ nullable: true }) title: string;
  @Column({ type: 'enum', enum: ReviewTemplate }) template: ReviewTemplate;
  @Column({ type: 'text', nullable: true }) summary: string;
  @Column({ type: 'jsonb', nullable: true }) issues: any[];
  @Column({ type: 'jsonb', nullable: true }) recommendations: any[];
  @Column({ type: 'jsonb', nullable: true }) fileIds: string[];
  @ManyToOne(() => Project, (p) => p.reviews, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'projectId' }) project: Project;
  @Column() projectId: string;
  @CreateDateColumn() createdAt: Date;
}
