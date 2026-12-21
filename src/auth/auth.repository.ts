import { Injectable } from "@nestjs/common";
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

    createUser(dto: RegisterDto, hashedPassword: string) {
        return this.prisma.users.create({
            data: {
                username: dto.username,
                email: dto.email,
                password_hash: hashedPassword,
            },
            omit: { password_hash: true},
        });
    }

    getUserById(id: string) {
        return this.prisma.users.findUnique({where: {id}});
    }
}