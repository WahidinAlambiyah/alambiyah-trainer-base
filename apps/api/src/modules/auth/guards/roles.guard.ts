import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

/**
 * Roles guard — future-ready for role-based authorization.
 *
 * Usage (when implemented):
 * @Roles(UserRole.ADMIN)
 * @UseGuards(JwtAuthGuard, RolesGuard)
 *
 * Currently returns true (allows all) until JWT auth is implemented.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(_context: ExecutionContext): boolean {
    return true;
  }
}
