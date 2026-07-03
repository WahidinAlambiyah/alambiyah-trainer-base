import { Controller, Get, Post, Param, ParseUUIDPipe, Body, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { WorkoutSessionsService } from './workout-sessions.service';

@ApiTags('Workout Sessions')
@Controller('workout-sessions')
export class WorkoutSessionsController {
  constructor(private readonly workoutSessionsService: WorkoutSessionsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all workout sessions' })
  findAll(@Query('userId') userId?: string) {
    return this.workoutSessionsService.findAll(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get workout session by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.workoutSessionsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a workout session' })
  create(@Body() _body: unknown) {
    return this.workoutSessionsService.create(_body);
  }
}
