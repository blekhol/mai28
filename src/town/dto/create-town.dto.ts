import { IsInt, IsNumber, IsPositive, IsString, Min, MinLength } from "class-validator";

export class CreateTownDto {
    @IsString()
    @MinLength(2)
    name: string;

    @IsInt()
    @Min(1)
    population: number;

    @IsNumber()
    @IsPositive()
    area: number;
}