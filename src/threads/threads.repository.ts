import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateThreadsDto } from "./dto/create.dto";
import { UpdateThreadsDto } from "./dto/update.dto";

@Injectable()
export class ThreadsRepository {
    constructor(private readonly prisma: PrismaService) {}

    getAllThreads() {
        return this.prisma.threads.findMany();
    }

    getMyThreads(userId: string) {
        return this.prisma.threads.findMany({
            where: {users: {id: userId}}
        });
    }

    getThreadsById(id: string) {
        return this.prisma.threads.findUnique({
            where: {id}
        });
    }

    createThreads(dto: CreateThreadsDto, userId: string) {
        return this.prisma.threads.create({
            data: {
                title: dto.title,
                content: dto.content,
                user_id: userId
            }
        });
    }

    updateThreads(dto: UpdateThreadsDto, id: string) {
        return this.prisma.threads.update({
            where: {id},
            data: dto,
        });
    }

    deleteThreads(id: string) {
        return this.prisma.threads.delete({
            where: {id}
        })
    }
}