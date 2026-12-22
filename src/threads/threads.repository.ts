import { Injectable, NotFoundException } from "@nestjs/common";
import { Prisma } from "generated/prisma/client";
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

    async updateThreads(dto: UpdateThreadsDto, id: string) {
        try {
            return await this.prisma.threads.update({
                where: {id},
                data: dto,
            });
        } catch (e) {
            this.rethrowNotFound(e);
        }
    }

    async deleteThreads(id: string) {
        try {
            return await this.prisma.threads.delete({
                where: {id}
            });
        } catch (e) {
            this.rethrowNotFound(e);
        }
    }

    // P2025 = record not found (e.g. thread deleted between the ownership check and the write)
    private rethrowNotFound(e: unknown): never {
        if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2025') {
            throw new NotFoundException('Threads not found');
        }
        throw e;
    }
}