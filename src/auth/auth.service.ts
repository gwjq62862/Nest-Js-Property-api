import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import * as bcrypt from 'bcryptjs';

import { UserService } from 'src/user/user.service';
import { JwtPayload } from './type/jwt-payload';
import * as argon from 'argon2'

@Injectable()
export class AuthService {
    constructor(private userService: UserService, private jwtService: JwtService) { }

    async validateUser(email: string, password: string): Promise<any> {
        const user = await this.userService.findbyEmail(email);
        if (!user) {
            throw new UnauthorizedException("User not found!")
        }

        const isPasswordVaild = await bcrypt.compare(password, user.password)

        if (!isPasswordVaild) {
            throw new UnauthorizedException("Invalid credentials")
        }

        return { id: user.id,roles:user.roles }
    }

    async login(userId: number) {
        const user = await this.userService.findOne(userId);
        if(!user) throw new UnauthorizedException("User not found!")
         const payload: JwtPayload = { sub: user.id, roles: user.roles };
        const token = this.jwtService.sign(payload)
        const refreshToken = this.jwtService.sign(payload,{
            secret:process.env.REFRESH_JWT_SECRET,
            expiresIn:process.env.REFRESH_JWT_EXPIRES_IN as any ||'7d' //that's not a best pratice in produtction
        })

         const hashedRefreshToken= await argon.hash(refreshToken)
         //store hashed refresh token in db
         await this.userService.update(userId,hashedRefreshToken)
        return {userId,token,refreshToken}
    }

    refreshToken(userId:number){
        const payload: JwtPayload = { sub: userId }
        const token = this.jwtService.sign(payload)
        return {
            id:userId,
            token,
        }
    }

    async validateRefreshToken(userId:number,refreshToken:string){
     const user=await this.userService.findOne(userId);
     if(!user || !user.hashedRefreshToken ) throw new UnauthorizedException("Invaild refresh token")
     const isRefreshTokenMatch= await argon.verify(user.hashedRefreshToken,refreshToken)
        if(!isRefreshTokenMatch) throw new UnauthorizedException("Invaild refresh token")

            return user;
    }

    async logout(userId:number){
        return this.userService.update(userId,null)
    }
}
