import { Controller, Get, Put, Param, Body } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { ProfilesService } from "./profiles.service";

@ApiTags("Profiles")
@Controller("profiles")
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get(":userId")
  @ApiOperation({ summary: "Get user profile" })
  findOne(@Param("userId") userId: string) {
    return this.profilesService.findOne(userId);
  }

  @Put(":userId")
  @ApiOperation({ summary: "Update user profile" })
  update(@Param("userId") userId: string, @Body() _body: unknown) {
    return this.profilesService.update(userId, _body);
  }
}
