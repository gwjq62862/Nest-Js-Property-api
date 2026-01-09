import {  Injectable } from "@nestjs/common";

import { PassportStrategy } from "@nestjs/passport"
import { ExtractJwt, Strategy } from "passport-jwt"
import { JwtPayload } from "../type/jwt-payload";

import "dotenv/config"
@Injectable()
export class JwtStreagies extends PassportStrategy(Strategy){
 constructor(){
    super({
      
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET!,
    });
 }
 async validate(payload:JwtPayload){
    return {id: payload.sub, roles: payload.roles}
 }
}