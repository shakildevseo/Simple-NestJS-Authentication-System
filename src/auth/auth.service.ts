import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
      constructor(private userService : UserService ){}

    login(identifier, pass){
     const user = this.userService.findOne(identifier)

    

     if(!user){
        throw new UnauthorizedException(` Invalid ${identifier}`)
     }  

     if(user.password !== pass){
        throw new UnauthorizedException("Invalid Password")
     }
     
     const {password, ...result} = user;

     return result
 
    }
}
