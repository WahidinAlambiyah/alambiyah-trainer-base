import { Controller, Get, Post, Param, ParseUUIDPipe, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { WorkoutPlansService } from './workout-plans.service';

@ApiTags('Workout Plans')
@Controller('workout-plans')
export class WorkoutPlansController {
  constructor(private readonly workoutPlansService: WorkoutPlansService) {}

  @Get()
  @ApiOperation({ summary: 'Get all workout plans' })
  findAll() {
    return this.workoutPlansService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get workout plan by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.workoutPlansService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a workout plan' })
  create(@Body() _body: unknown) {
    return this.workoutPlansService.create(_body);
  }
}
