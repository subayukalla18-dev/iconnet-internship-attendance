import { IsString, IsOptional } from 'class-validator';

export class CheckoutDto {
    @IsString()
    activity: string;

    @IsOptional()
    @IsString()
    reason?: string;
}
