import { Body, Controller, Get, Post} from '@nestjs/common';
import { LoginDTO } from './login-dto/loginDTO';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly  auth : AuthService){}
    @Get()
    findAll(){
        return []
    }

    @Post("login")
    login(@Body()  dto : LoginDTO){
        const {identifier, password} = dto
        return this.auth.login(identifier, password)

    }

}
