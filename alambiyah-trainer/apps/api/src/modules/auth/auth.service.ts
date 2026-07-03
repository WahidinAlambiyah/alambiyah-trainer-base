import { Injectable } from "@nestjs/common";

@Injectable()
export class AuthService {
  register(_body: unknown) {
    return { message: "Registration endpoint is ready" };
  }

  login(_body: unknown) {
    return { message: "Login endpoint is ready" };
  }

  refresh(_body: unknown) {
    return { message: "Token refresh endpoint is ready" };
  }
}
