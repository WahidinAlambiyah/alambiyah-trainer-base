import { Controller, Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ExercisesService } from './exercises.service';

@ApiTags('Exercises')
@Controller('exercises')
export class ExercisesController {
  constructor(private readonly exercisesService: ExercisesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all exercises' })
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'muscleGroup', required: false })
  findAll(
    @Query('category') category?: string,
    @Query('muscleGroup') muscleGroup?: string,
  ) {
    return this.exercisesService.findAll({ category, muscleGroup });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get exercise by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.exercisesService.findOne(id);
  }
}
