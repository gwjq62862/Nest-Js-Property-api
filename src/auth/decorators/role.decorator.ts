import { SetMetadata } from "@nestjs/common";
import { Role } from "../enums/role.enum";

export const ROLES_KEY='roles';
export const RoleDecorator=(...roles:[Role,...Role[]])=>{
   return SetMetadata(ROLES_KEY,roles)
}