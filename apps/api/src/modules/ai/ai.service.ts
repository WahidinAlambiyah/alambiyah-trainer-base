import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AIProvider } from './interfaces/ai-provider.interface';
import { OpenAIProvider } from './providers/openai.provider';
import { MockProvider } from './providers/mock.provider';

@Injectable()
export class AiService implements OnModuleInit {
  private readonly logger = new Logger(AiService.name);
  private provider: AIProvider;
  private readonly providers: Map<string, AIProvider> = new Map();

  constructor(
    private configService: ConfigService,
    openAIProvider: OpenAIProvider,
    mockProvider: MockProvider,
  ) {
    this.providers.set('openai', openAIProvider);
    this.providers.set('mock', mockProvider);
    this.provider = mockProvider;
  }

  onModuleInit() {
    const configuredProvider = this.configService.get<string>('AI_PROVIDER') || 'mock';
    const selected = this.providers.get(configuredProvider);

    if (selected && selected.isAvailable()) {
      this.provider = selected;
      this.logger.log(`AI provider set to: ${selected.name}`);
    } else {
      this.provider = this.providers.get('mock')!;
      this.logger.warn(
        `Provider "${configuredProvider}" not available. Falling back to mock provider.`,
      );
    }
  }

  async chat(message: string, userId?: string) {
    const response = await this.provider.chat({
      message,
      userId: userId || 'anonymous',
    });

    return {
      message: 'AI chat endpoint is ready',
      response: response.content,
      provider: this.provider.name,
      metadata: response.metadata,
    };
  }

  async recommend(userId: string, context?: string) {
    const response = await this.provider.generateRecommendations({
      userId,
      context: context ? JSON.parse(context) : undefined,
    });

    return {
      message: 'AI recommendation endpoint is ready',
      provider: this.provider.name,
      recommendations: response.recommendations,
    };
  }

  getCurrentProvider(): string {
    return this.provider.name;
  }
}
