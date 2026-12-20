import {
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';

@Injectable()
export class VehiclesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(ownerId: string, dto: CreateVehicleDto) {
    try {
      return await this.prisma.vehicle.create({
        data: {
          ownerId,
          make: dto.make,
          model: dto.model,
          year: dto.year,
          registrationNumber: dto.registrationNumber.trim().toUpperCase(),
          vehicleType: dto.vehicleType,
          transmission: dto.transmission,
          fuelType: dto.fuelType,
          seats: dto.seats,
          description: dto.description,
          state: dto.state,
          city: dto.city,
          dailyRate: dto.dailyRate,
        },
      });
    } catch (error) {
      if (
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'A vehicle with this registration number already exists.',
        );
      }

      throw error;
    }
  }
}