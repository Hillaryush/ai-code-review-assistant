import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { AiProvider } from '../../ai/entities/ai-provider.entity';
import { ChatSession } from '../../chat/entities/chat-session.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;

  @Column()
  passwordHash: string;

  @Column({ nullable: true })
  refreshToken: string;

  @OneToMany(() => Project, (p) => p.user)
  projects: Project[];

  @OneToMany(() => AiProvider, (a) => a.user)
  aiProviders: AiProvider[];

  @OneToMany(() => ChatSession, (c) => c.user)
  chatSessions: ChatSession[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
