import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * JWT authentication guard — structure prepared for passport-jwt.
 *
 * When JWT strategy is implemented, this guard will:
 * - Extract JWT from Authorization header
 * - Validate the token
 * - Attach user payload to request
 *
 * Currently returns true (allows all) until strategy is implemented.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest<TUser = unknown>(
    _err: unknown,
    user: TUser,
    _info: unknown,
    _context: ExecutionContext,
  ): TUser {
    return user;
  }
}
