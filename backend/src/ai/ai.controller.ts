import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { AiService } from './ai.service';
import { CreateProviderDto } from './dto/create-provider.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('ai/providers')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Get()
  findAll(@Request() req) { return this.aiService.findAll(req.user.sub); }

  @Post()
  create(@Body() dto: CreateProviderDto, @Request() req) { return this.aiService.create(dto, req.user.sub); }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: CreateProviderDto, @Request() req) { return this.aiService.update(id, dto, req.user.sub); }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) { return this.aiService.remove(id, req.user.sub); }
}
