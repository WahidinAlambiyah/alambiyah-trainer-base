import { Injectable, Logger, OnModuleInit, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AIProvider, RecommendationRequest } from './interfaces/ai-provider.interface';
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
    try {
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
    } catch (error) {
      this.logger.error(`AI provider "${this.provider.name}" chat failed:`, error);
      return {
        message: 'AI chat endpoint is ready',
        response: 'I\'m sorry, I encountered an error processing your request. Please try again later.',
        provider: this.provider.name,
        metadata: { error: 'Provider request failed' },
      };
    }
  }

  async recommend(userId: string, context?: string) {
    let parsedContext: RecommendationRequest['context'] | undefined;

    if (context) {
      try {
        parsedContext = JSON.parse(context) as RecommendationRequest['context'];
      } catch {
        throw new BadRequestException(
          'Invalid context format. The context parameter must be a valid JSON string.',
        );
      }
    }

    try {
      const response = await this.provider.generateRecommendations({
        userId,
        context: parsedContext,
      });

      return {
        message: 'AI recommendation endpoint is ready',
        provider: this.provider.name,
        recommendations: response.recommendations,
      };
    } catch (error) {
      this.logger.error(
        `AI provider "${this.provider.name}" generateRecommendations failed:`,
        error,
      );
      return {
        message: 'Failed to generate recommendations. Please try again later.',
        provider: this.provider.name,
        recommendations: [],
      };
    }
  }

  getCurrentProvider(): string {
    return this.provider.name;
  }
}
