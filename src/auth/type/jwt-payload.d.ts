import { Role } from "../enums/role.enum";

 export type JwtPayload={
    sub:number,
    roles?:Role;
 }