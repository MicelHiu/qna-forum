import { IsString } from "class-validator";

export class UpdateThreadsDto {
    @IsString()
    title?: string;

    @IsString()
    content?: string;
}