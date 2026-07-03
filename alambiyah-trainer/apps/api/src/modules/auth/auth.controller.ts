import { Controller, Post, Body } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { AuthService } from "./auth.service";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  @ApiOperation({ summary: "Register a new user" })
  register(@Body() _body: unknown) {
    return this.authService.register(_body);
  }

  @Post("login")
  @ApiOperation({ summary: "Authenticate user" })
  login(@Body() _body: unknown) {
    return this.authService.login(_body);
  }

  @Post("refresh")
  @ApiOperation({ summary: "Refresh access token" })
  refresh(@Body() _body: unknown) {
    return this.authService.refresh(_body);
  }
}
