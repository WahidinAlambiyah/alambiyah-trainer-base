import { Controller, Get, Post, Put, Param, ParseUUIDPipe, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ExerciseLogsService } from './exercise-logs.service';

@ApiTags('Workout Exercises')
@Controller('workout-exercises')
export class ExerciseLogsController {
  constructor(private readonly exerciseLogsService: ExerciseLogsService) {}

  @Get('session/:sessionId')
  @ApiOperation({ summary: 'Get all exercises for a workout session' })
  findBySession(@Param('sessionId', ParseUUIDPipe) sessionId: string) {
    return this.exerciseLogsService.findBySession(sessionId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get workout exercise by ID (includes sets)' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.exerciseLogsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Add an exercise to a workout session' })
  create(@Body() _body: unknown) {
    return this.exerciseLogsService.create(_body);
  }

  @Post(':exerciseId/sets')
  @ApiOperation({ summary: 'Log a set for a workout exercise' })
  addSet(
    @Param('exerciseId', ParseUUIDPipe) exerciseId: string,
    @Body() _body: unknown,
  ) {
    return this.exerciseLogsService.addSet(exerciseId, _body);
  }
}
