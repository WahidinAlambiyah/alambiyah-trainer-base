import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ProgressService } from './progress.service';

@ApiTags('Progress')
@Controller('progress')
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  @Get('summary')
  @ApiOperation({ summary: 'Get user progress summary' })
  summary(@Query('userId') userId?: string) {
    return this.progressService.summary(userId);
  }

  @Get('history')
  @ApiOperation({ summary: 'Get user progress history' })
  history(@Query('userId') userId?: string, @Query('days') days?: number) {
    return this.progressService.history(userId, days);
  }
}
