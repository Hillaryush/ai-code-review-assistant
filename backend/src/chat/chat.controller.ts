import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ChatService } from './chat.service';
import { SendMessageDto } from './dto/send-message.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('projects/:projectId/chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('sessions')
  getSessions(@Param('projectId') projectId: string, @Request() req) {
    return this.chatService.getSessions(projectId, req.user.sub);
  }

  @Post('sessions')
  createSession(@Param('projectId') projectId: string, @Request() req) {
    return this.chatService.createSession(projectId, req.user.sub);
  }

  @Get('sessions/:sessionId')
  getMessages(@Param('sessionId') sessionId: string) {
    return this.chatService.getMessages(sessionId);
  }

  @Post('sessions/:sessionId/messages')
  sendMessage(@Param('projectId') projectId: string, @Param('sessionId') sessionId: string, @Body() dto: SendMessageDto, @Request() req) {
    return this.chatService.sendMessage(sessionId, projectId, dto, req.user.sub);
  }
}
