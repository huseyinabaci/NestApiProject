import { Body, Controller, Get, Post } from "@nestjs/common";
import { UserService } from "src/application/user.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { User } from "src/domain/user.entity";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Users')
@Controller('users')
export class UserController{
    constructor(private readonly userService : UserService){}

    @Post()
    @ApiOperation({ summary: 'Yeni kullanıcı oluştur' })
    @ApiResponse({ status: 201, description: 'Kullanıcı başarıyla oluşturuldu.', type: User })
    async createUser(@Body() dto : CreateUserDto) : Promise<User>{
        return this.userService.createUser(dto);
    }

    @Get()
    @ApiOperation({ summary: 'Tüm kullanıcıları listele' })
    @ApiResponse({ status: 200, description: 'Kullanıcı listesi', type: [User] })
    async getUsers() : Promise<User[]>{
        return this.userService.getAllUser();
    }
}