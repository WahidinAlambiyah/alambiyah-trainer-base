import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  AIProvider,
  ChatRequest,
  ChatResponse,
  RecommendationRequest,
  RecommendationResponse,
} from '../interfaces/ai-provider.interface';

@Injectable()
export class OpenAIProvider implements AIProvider {
  readonly name = 'openai';
  private readonly logger = new Logger(OpenAIProvider.name);
  private apiKey: string | null;

  constructor(private configService: ConfigService) {
    this.apiKey = this.configService.get<string>('AI_API_KEY') || null;
  }

  async chat(_request: ChatRequest): Promise<ChatResponse> {
    this.logger.log('OpenAI chat endpoint called (placeholder)');
    return {
      content: 'This is a placeholder response from the OpenAI provider.',
      metadata: { provider: 'openai', placeholder: true },
    };
  }

  async generateRecommendations(
    _request: RecommendationRequest,
  ): Promise<RecommendationResponse> {
    this.logger.log('OpenAI recommendations endpoint called (placeholder)');
    return {
      recommendations: [
        {
          type: 'WORKOUT_PLAN',
          title: 'Sample Workout Plan',
          description: 'A placeholder recommendation from OpenAI.',
          priority: 1,
          content: {},
        },
      ],
    };
  }

  isAvailable(): boolean {
    return !!this.apiKey;
  }
}
