import { Controller, Get, Post, Param, Body } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { ExerciseLogsService } from "./exercise-logs.service";

@ApiTags("Exercise Logs")
@Controller("exercise-logs")
export class ExerciseLogsController {
  constructor(private readonly exerciseLogsService: ExerciseLogsService) {}

  @Get()
  @ApiOperation({ summary: "Get all exercise logs" })
  findAll() {
    return this.exerciseLogsService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get exercise log by ID" })
  findOne(@Param("id") id: string) {
    return this.exerciseLogsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: "Create a new exercise log" })
  create(@Body() _body: unknown) {
    return this.exerciseLogsService.create(_body);
  }
}
