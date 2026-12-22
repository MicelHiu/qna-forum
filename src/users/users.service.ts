import { Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt'
import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService {
    constructor(
        private readonly usersRepository: UsersRepository
    ) {}

    async getUserById(id: string) {
        const user = await this.usersRepository.getUserById(id);
        if(!user) throw new NotFoundException(`User with id ${id} is not found`);

        return user;
    }
}
