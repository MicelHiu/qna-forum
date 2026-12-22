import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class UpdateThreadsDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    title?: string;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    content?: string;
}
