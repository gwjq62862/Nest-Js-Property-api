import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import { ROLES_KEY } from 'src/auth/decorators/role.decorator';
import { Role } from 'src/auth/enums/role.enum';

@Injectable()
export class RoleGuardGuard implements CanActivate {
  constructor(private  reflector:Reflector){}
  canActivate(
    context: ExecutionContext,
  ): boolean  {
    const requiredRoles=this.reflector.getAllAndOverride<Role[]>(ROLES_KEY,[
        context.getHandler(),
        context.getClass()
    ]); 
        const user=context.switchToHttp().getRequest().user;
        const hasRequiredRole=requiredRoles.some((role)=>user.roles?.includes(role));
        if (!hasRequiredRole) { throw new ForbiddenException(`You need one of these roles: ${requiredRoles.join(', ')}`); }
        return hasRequiredRole;
  }
}
