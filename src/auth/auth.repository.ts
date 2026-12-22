import { ConflictException, Injectable } from "@nestjs/common";
import { Prisma } from "generated/prisma/client";
import { PrismaService } from "src/prisma/prisma.service";
import { RegisterDto } from "./dto/register.dto";

@Injectable()
export class AuthRepository {
    constructor(private readonly prisma: PrismaService) {}

    getEmail(email: string) {
        return this.prisma.users.findUnique({
            where: {email},
        });
    }

    async getPassword(email: string): Promise<string | null> {
        const user = await this.prisma.users.findUnique({
            where: {email},
            select: { password_hash: true},
        });

        return user?.password_hash || null;
    }

    async createUser(dto: RegisterDto, hashedPassword: string) {
        try {
            return await this.prisma.users.create({
                data: {
                    username: dto.username,
                    email: dto.email,
                    password_hash: hashedPassword,
                },
                omit: { password_hash: true},
            });
        } catch (e) {
            // P2002 = unique constraint (email) violated, e.g. two concurrent registrations
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
                throw new ConflictException('Email already registered');
            }
            throw e;
        }
    }

    getUserById(id: string) {
        return this.prisma.users.findUnique({where: {id}});
    }
}