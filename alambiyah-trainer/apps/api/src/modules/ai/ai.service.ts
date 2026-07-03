import { Injectable } from '@nestjs/common';

@Injectable()
export class AiService {
  chat(_message: string) {
    return {
      message: 'AI chat endpoint is ready',
      response: 'This is a placeholder AI response.',
    };
  }

  recommend(_userId: string, _context?: string) {
    return {
      message: 'AI recommendation endpoint is ready',
      recommendations: [],
    };
  }
}
