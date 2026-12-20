import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import {
  FuelType,
  Transmission,
  VehicleType,
} from '@prisma/client';

export class CreateVehicleDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  make: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  model: string;

  @IsInt()
  @Min(1980)
  @Max(new Date().getFullYear() + 1)
  year: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  registrationNumber: string;

  @IsEnum(VehicleType)
  vehicleType: VehicleType;

  @IsEnum(Transmission)
  transmission: Transmission;

  @IsEnum(FuelType)
  fuelType: FuelType;

  @IsInt()
  @Min(1)
  @Max(50)
  seats: number;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  state: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  city: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  dailyRate: number;
}
