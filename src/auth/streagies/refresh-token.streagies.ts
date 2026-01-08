import {  Injectable, UnauthorizedException } from "@nestjs/common";

import { PassportStrategy } from "@nestjs/passport"
import { ExtractJwt, Strategy } from "passport-jwt"
import { JwtPayload } from "../type/jwt-payload";

import "dotenv/config"
import { Request } from "express";
import { AuthService } from "../auth.service";
@Injectable()
export class RefreshTokenStreagies extends PassportStrategy(Strategy,'jwt-refresh'){
 constructor(
   private readonly authService:AuthService
 ){
    super({
      
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.REFRESH_JWT_SECRET!,
      passReqToCallback:true,
    });
 }
 async validate(req: Request, payload: JwtPayload){
    const refreshToeken= req.get("authorization")?.replace("Bearer ","").trim();
      if(!refreshToeken) throw new UnauthorizedException("Invalid refresh token")
    return this.authService.validateRefreshToken(payload.sub,refreshToeken)
 }
}