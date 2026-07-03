import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  register(_dto: RegisterDto) {
    return {
      message: 'Registration endpoint is ready',
    };
  }

  login(_dto: LoginDto) {
    return {
      message: 'Login endpoint is ready',
    };
  }

  refresh(_refreshToken: string) {
    return {
      message: 'Token refresh endpoint is ready',
    };
  }
}
