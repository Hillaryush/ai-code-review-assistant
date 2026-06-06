import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from '../../database/entities/user.entity';
import { Project } from '../../database/entities/project.entity';
import { Message } from './message.entity';

@Entity('chat_sessions')
export class ChatSession {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ nullable: true }) title: string;
  @ManyToOne(() => User, (u) => u.chatSessions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' }) user: User;
  @Column() userId: string;
  @ManyToOne(() => Project, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'projectId' }) project: Project;
  @Column() projectId: string;
  @OneToMany(() => Message, (m) => m.session) messages: Message[];
  @CreateDateColumn() createdAt: Date;
}
