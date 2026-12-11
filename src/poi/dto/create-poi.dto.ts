import { IsInt, IsNumber, IsString, Max, Min, MinLength } from "class-validator";

export class CreatePoiDto {
    @IsString()
    @MinLength(3)
    name: string;

    @IsInt()
    typeId: number;

    @IsInt()
    townId: number;

    @IsNumber()
    @Min(-90.0)
    @Max(90.0)
    latitude: number;

    @IsNumber()
    @Min(-180.0)
    @Max(180.0)
    longitude: number;
}