import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AiProvider } from './entities/ai-provider.entity';
import { CreateProviderDto } from './dto/create-provider.dto';
import { ReviewTemplate } from '../reviews/entities/review.entity';
import { REVIEW_TEMPLATES } from './templates/review-templates';

@Injectable()
export class AiService {
  constructor(@InjectRepository(AiProvider) private repo: Repository<AiProvider>) {}

  findAll(userId: string) { return this.repo.find({ where: { userId } }); }

  create(dto: CreateProviderDto, userId: string) {
    const provider = this.repo.create({ ...dto, userId });
    return this.repo.save(provider);
  }

  async update(id: string, dto: CreateProviderDto, userId: string) {
    const provider = await this.repo.findOne({ where: { id, userId } });
    if (!provider) throw new NotFoundException();
    Object.assign(provider, dto);
    return this.repo.save(provider);
  }

  async remove(id: string, userId: string) {
    const provider = await this.repo.findOne({ where: { id, userId } });
    if (!provider) throw new NotFoundException();
    await this.repo.remove(provider);
  }

  async getProviderConfig(providerId?: string, userId?: string) {
    let baseURL = 'https://api.openai.com/v1';
    let apiKey = process.env.DEFAULT_AI_API_KEY || '';
    let model = 'gpt-4o-mini';

    if (providerId) {
      const provider = await this.repo.findOne({ where: { id: providerId } });
      if (provider) {
        baseURL = provider.baseUrl;
        apiKey = provider.apiKey;
        model = provider.model;
      }
    } else if (userId) {
      const providers = await this.repo.find({ where: { userId } });
      if (providers.length > 0) {
        baseURL = providers[0].baseUrl;
        apiKey = providers[0].apiKey;
        model = providers[0].model;
      }
    }

    console.log('Provider config:', { providerId, userId, baseURL, model, apiKeyStart: apiKey?.substring(0, 15) });
    return { baseURL, apiKey, model };
  }

  async callAI(baseURL: string, apiKey: string, model: string, messages: any[]) {
    const url = `${baseURL}/chat/completions`;
    console.log('Calling AI:', url, 'with key:', apiKey?.substring(0, 15));

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'AI Code Review Assistant',
      },
      body: JSON.stringify({ model, messages }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`AI API error ${response.status}: ${error}`);
    }

    const data = await response.json() as any;
    return data.choices?.[0]?.message?.content || '';
  }

  async runReview(files: any[], template: ReviewTemplate, providerId?: string, userId?: string) {
    const { baseURL, apiKey, model } = await this.getProviderConfig(providerId, userId);
    const prompt = REVIEW_TEMPLATES[template];
    const codeContext = files.map((f) => `### ${f.filename}\n\`\`\`${f.language}\n${f.content}\n\`\`\``).join('\n\n');

    const text = await this.callAI(baseURL, apiKey, model, [
      { role: 'system', content: prompt.system },
      { role: 'user', content: `${prompt.user}\n\n${codeContext}\n\nRespond ONLY with valid JSON: { "summary": "string", "issues": [{ "title": "string", "description": "string", "severity": "critical|high|medium|low", "file": "string", "line": 0 }], "recommendations": [{ "title": "string", "description": "string" }] }` },
    ]);

    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : { summary: text, issues: [], recommendations: [] };
    } catch {
      return { summary: text, issues: [], recommendations: [] };
    }
  }

  async chat(messages: any[], codeContext: string, providerId?: string, userId?: string) {
    const { baseURL, apiKey, model } = await this.getProviderConfig(providerId, userId);
    return this.callAI(baseURL, apiKey, model, [
      { role: 'system', content: `You are a helpful code assistant. Use the following code files as context:\n\n${codeContext}` },
      ...messages,
    ]);
  }
}