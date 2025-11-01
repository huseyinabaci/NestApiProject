import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, Length } from "class-validator";

export class CreateUserDto{
    @ApiProperty({ example: 'string' })
    @IsNotEmpty({message: 'Name is not empty'})
    @Length(3,50,{message: 'Name contains between 3 and 50'})
    name: string;
    
    @ApiProperty({ example: 'string' })
    @IsEmail({},{message:'Enter a valid email address please!'})
    email: string;
}