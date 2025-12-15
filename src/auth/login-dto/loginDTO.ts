import {IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class LoginDTO  {
    @IsString()
    @IsNotEmpty()
    identifier  : string
    
    @MinLength(4)
    @MaxLength(30)
    @IsNotEmpty()
    password : string
    
}