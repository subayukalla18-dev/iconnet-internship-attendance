import { Type } from 'class-transformer';
import { IsNumber } from 'class-validator';

export class CheckInDto {
  @Type(() => Number)
  @IsNumber()
  lat: number;

  @Type(() => Number)
  @IsNumber()
  lng: number;
}
