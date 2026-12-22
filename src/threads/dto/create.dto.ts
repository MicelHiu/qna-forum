import { IsString } from "class-validator";

export class CreateThreadsDto {
    @IsString()
    title!: string;

    @IsString()
    content!: string;
}