import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { ThreadsRepository } from './threads.repository';
import { CreateThreadsDto } from './dto/create.dto';
import { UpdateThreadsDto } from './dto/update.dto';

@Injectable()
export class ThreadsService {
    constructor(private readonly threadsRepository: ThreadsRepository) {}

    getAllThreads() {
        return this.threadsRepository.getAllThreads();
    }

    getMyThreads(userId: string){
        return this.threadsRepository.getMyThreads( userId);
    }

    async getThreadsById(id: string) {
        const data = await this.threadsRepository.getThreadsById(id);
        if(!data) throw new NotFoundException('Threads not found');
        return data;
    }

    createThreads(dto: CreateThreadsDto, userId: string) {
        return this.threadsRepository.createThreads(dto, userId);
    }

    async updateThreads(dto: UpdateThreadsDto, id: string, userId: string) {
        const thread = await this.threadsRepository.getThreadsById(id);
        if(!thread) throw new NotFoundException('Threads not found');
        if(thread.user_id !== userId ) throw new ForbiddenException('Not your thread');
        return this.threadsRepository.updateThreads(dto, id);
    }

    async deleteThreads(id: string, userId: string) {
        const thread = await this.threadsRepository.getThreadsById(id);
        if(!thread) throw new NotFoundException('Threads not found');
        if(thread.user_id !== userId ) throw new ForbiddenException('Not your thread');
        return this.threadsRepository.deleteThreads(id);
    }
}
