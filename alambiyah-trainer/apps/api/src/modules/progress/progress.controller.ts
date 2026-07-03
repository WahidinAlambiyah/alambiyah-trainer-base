import { Controller, Get, Param } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { ProgressService } from "./progress.service";

@ApiTags("Progress")
@Controller("progress")
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  @Get("summary")
  @ApiOperation({ summary: "Get overall progress summary" })
  getSummary() {
    return this.progressService.getSummary();
  }

  @Get(":userId")
  @ApiOperation({ summary: "Get user progress" })
  getUserProgress(@Param("userId") userId: string) {
    return this.progressService.getUserProgress(userId);
  }
}
