import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../database/entities/user.entity';

@Entity('ai_providers')
export class AiProvider {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column() baseUrl: string;
  @Column({ nullable: true }) apiKey: string;
  @Column() model: string;
  @Column({ default: false }) isDefault: boolean;
  @ManyToOne(() => User, (u) => u.aiProviders, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' }) user: User;
  @Column() userId: string;
  @CreateDateColumn() createdAt: Date;
}
