import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Project } from '../../database/entities/project.entity';

@Entity('files')
export class File {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() filename: string;
  @Column() path: string;
  @Column({ nullable: true }) mimeType: string;
  @Column({ default: 0 }) size: number;
  @Column({ nullable: true }) language: string;
  @ManyToOne(() => Project, (p) => p.files, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'projectId' }) project: Project;
  @Column() projectId: string;
  @CreateDateColumn() createdAt: Date;
}
