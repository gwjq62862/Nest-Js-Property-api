import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

import { LocalStrategy } from './streagies/local.streagies';

import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entites/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { UserModule } from 'src/user/user.module';
import { JwtStreagies } from './streagies/jwt.streagies';
import { RefreshTokenStreagies } from './streagies/refresh-token.streagies';

@Module({
  imports: [UserModule,TypeOrmModule.forFeature([User]), JwtModule.registerAsync({

    useFactory: () => ({
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: process.env.JWT_EXPIRES_IN as any || '1d'
      }
    })

  })],
  controllers: [AuthController],
  providers: [AuthService, LocalStrategy,JwtStreagies,RefreshTokenStreagies],
})
export class AuthModule { }



