import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatSession } from './entities/chat-session.entity';
import { Message } from './entities/message.entity';
import { SendMessageDto } from './dto/send-message.dto';
import { FilesService } from '../files/files.service';
import { AiService } from '../ai/ai.service';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChatSession) private sessionRepo: Repository<ChatSession>,
    @InjectRepository(Message) private messageRepo: Repository<Message>,
    private filesService: FilesService,
    private aiService: AiService,
  ) {}

  getSessions(projectId: string, userId: string) {
    return this.sessionRepo.find({ where: { projectId, userId }, order: { createdAt: 'DESC' } });
  }

  createSession(projectId: string, userId: string) {
    const session = this.sessionRepo.create({ projectId, userId, title: 'New Chat' });
    return this.sessionRepo.save(session);
  }

  getMessages(sessionId: string) {
    return this.messageRepo.find({ where: { sessionId }, order: { createdAt: 'ASC' } });
  }

  async sendMessage(sessionId: string, projectId: string, dto: SendMessageDto, userId: string) {
    const userMsg = this.messageRepo.create({ role: 'user', content: dto.message, sessionId });
    await this.messageRepo.save(userMsg);

    const allFiles = await this.filesService.findAll(projectId, userId);
    const codeContext = (
      await Promise.all(allFiles.slice(0, 10).map((f) => this.filesService.getContent(f.id, userId)))
    ).map((f) => `### ${f.filename}\n\`\`\`${f.language}\n${(f as any).content?.slice(0, 2000)}\n\`\`\``).join('\n\n');

    const history = await this.getMessages(sessionId);
    const messages = history.map((m) => ({ role: m.role, content: m.content }));
    const reply = await this.aiService.chat(messages, codeContext, dto.providerId, userId);

    const assistantMsg = this.messageRepo.create({ role: 'assistant', content: reply, sessionId });
    return this.messageRepo.save(assistantMsg);
  }
}