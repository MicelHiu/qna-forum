import { IsNotEmpty, IsString } from "class-validator";

export class CreateThreadsDto {
    @IsString()
    @IsNotEmpty()
    title!: string;

    @IsString()
    @IsNotEmpty()
    content!: string;
}
