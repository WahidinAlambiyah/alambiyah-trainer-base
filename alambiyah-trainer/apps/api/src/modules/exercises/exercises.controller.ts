import { Controller, Get, Post, Param, Body } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { ExercisesService } from "./exercises.service";

@ApiTags("Exercises")
@Controller("exercises")
export class ExercisesController {
  constructor(private readonly exercisesService: ExercisesService) {}

  @Get()
  @ApiOperation({ summary: "Get all exercises" })
  findAll() {
    return this.exercisesService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get exercise by ID" })
  findOne(@Param("id") id: string) {
    return this.exercisesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: "Create a new exercise" })
  create(@Body() _body: unknown) {
    return this.exercisesService.create(_body);
  }
}
