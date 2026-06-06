import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ChatSession } from './chat-session.entity';

@Entity('messages')
export class Message {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'enum', enum: ['user', 'assistant'] }) role: 'user' | 'assistant';
  @Column({ type: 'text' }) content: string;
  @ManyToOne(() => ChatSession, (s) => s.messages, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'sessionId' }) session: ChatSession;
  @Column() sessionId: string;
  @CreateDateColumn() createdAt: Date;
}
