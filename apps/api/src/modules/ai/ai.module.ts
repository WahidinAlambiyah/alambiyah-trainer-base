import { Module } from '@nestjs/common';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';
import { OpenAIProvider } from './providers/openai.provider';
import { MockProvider } from './providers/mock.provider';

@Module({
  controllers: [AiController],
  providers: [AiService, OpenAIProvider, MockProvider],
  exports: [AiService],
})
export class AiModule {}
