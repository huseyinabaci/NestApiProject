import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "src/domain/user.entity";
import { Repository } from "typeorm";

@Injectable()
export class UserRepository{
    constructor(
        @InjectRepository(User)
        private readonly repo: Repository<User>
    ){}

    async createUser(user:Partial<User>): Promise<User>{
        const newUser = this.repo.create(user);
        return this.repo.save(user);
    }

    async getAllUser(): Promise<User[]>{
        return this.repo.find();
    }

    async findByEmail(email: string): Promise<User | null> {
    return this.repo.findOne({ where: { email } });
    }
    
    async findById(id: number): Promise<User | null> {
    return this.repo.findOne({ where: { id } });
    }
}