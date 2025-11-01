import { BadRequestException, Injectable } from "@nestjs/common";
import { User } from "src/domain/user.entity";
import { UserRepository } from "src/infrastructure/typeorm/user.repository";

@Injectable()
export class UserService{
    constructor(private readonly userRepository: UserRepository) {}

    async createUser(user: Partial<User>) : Promise<User>{
        if (!user.email) {
            throw new BadRequestException('Email is required');
        }

        const existing =  await this.userRepository.findByEmail(user.email);

        if(existing){
            throw new BadRequestException('This email already has')
        }

        return this.userRepository.createUser(user);
    }

    async getAllUser(): Promise<User[]>{
        return this.userRepository.getAllUser();
    }
}