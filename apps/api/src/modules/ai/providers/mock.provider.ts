import { Injectable } from '@nestjs/common';
import {
  AIProvider,
  ChatRequest,
  ChatResponse,
  RecommendationRequest,
  RecommendationResponse,
} from '../interfaces/ai-provider.interface';

@Injectable()
export class MockProvider implements AIProvider {
  readonly name = 'mock';

  async chat(_request: ChatRequest): Promise<ChatResponse> {
    return {
      content: `[Mock AI Response] You said: "${_request.message}". This is a simulated response for development.`,
      metadata: { provider: 'mock', placeholder: true },
    };
  }

  async generateRecommendations(
    _request: RecommendationRequest,
  ): Promise<RecommendationResponse> {
    return {
      recommendations: [
        {
          type: 'WORKOUT_PLAN',
          title: 'Full Body Split',
          description:
            'A balanced full-body workout plan for general fitness improvement.',
          priority: 1,
          content: {
            exercises: ['Push-ups', 'Squats', 'Planks', 'Rows'],
            frequency: '3x per week',
          },
        },
        {
          type: 'EXERCISE_VARIATION',
          title: 'Try Bulgarian Split Squats',
          description:
            'Excellent unilateral exercise to address muscle imbalances.',
          priority: 2,
          content: {
            alternatives: ['Goblet Squats', 'Lunges', 'Step-ups'],
          },
        },
      ],
    };
  }

  isAvailable(): boolean {
    return true;
  }
}
