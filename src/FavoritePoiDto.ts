import { IsInt } from "class-validator";

export class FavoritePoiDto {
    @IsInt()
    userId: number;
}