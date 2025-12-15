import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [AppModule,  ConfigModule.forRoot({isGlobal : true}), AuthModule, UserModule],
  providers: [AppService],
})
export class AppModule {}
