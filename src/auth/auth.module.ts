import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/prisma/prisma.module';
import { AuthRepository } from './auth.repository';
import { JwtAuthGuard } from './jwt-auth-guard';

@Module({
   imports: [
    //registerAsync to JWT_SECRET is read at bookstrap, after dotenv has run
    JwtModule.registerAsync({
      useFactory: () => {
        const secret = process.env.JWT_SECRET;
        if(!secret) {
          throw new Error('JWT_SECRET is not set');
        }
        return {
          secret,
          signOptions: {expiresIn: '1h'},
        };
      },
    }), 
    PrismaModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService, 
    AuthRepository, 
    JwtAuthGuard 
  ],
  exports: [AuthService, JwtAuthGuard, JwtModule],

})
export class AuthModule {}
