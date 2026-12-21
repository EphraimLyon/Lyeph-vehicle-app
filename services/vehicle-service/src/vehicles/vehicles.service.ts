import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import {
  Prisma,
  VehicleStatus,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { ListVehiclesDto } from './dto/list-vehicles.dto';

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
    } catch (error: unknown) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'A vehicle with this registration number already exists.',
        );
      }

      throw error;
    }
  }

  async findAll(query: ListVehiclesDto) {
    if (
      query.minDailyRate !== undefined &&
      query.maxDailyRate !== undefined &&
      query.minDailyRate > query.maxDailyRate
    ) {
      throw new BadRequestException(
        'minDailyRate cannot be greater than maxDailyRate.',
      );
    }

    const where: Prisma.VehicleWhereInput = {
      status: VehicleStatus.ACTIVE,

      ...(query.state && {
        state: {
          contains: query.state,
          mode: 'insensitive',
        },
      }),

      ...(query.city && {
        city: {
          contains: query.city,
          mode: 'insensitive',
        },
      }),

      ...(query.make && {
        make: {
          contains: query.make,
          mode: 'insensitive',
        },
      }),

      ...(query.model && {
        model: {
          contains: query.model,
          mode: 'insensitive',
        },
      }),

      ...(query.vehicleType && {
        vehicleType: query.vehicleType,
      }),

      ...(query.transmission && {
        transmission: query.transmission,
      }),

      ...(query.fuelType && {
        fuelType: query.fuelType,
      }),

      ...(query.seats !== undefined && {
        seats: {
          gte: query.seats,
        },
      }),

      ...((query.minDailyRate !== undefined ||
        query.maxDailyRate !== undefined) && {
        dailyRate: {
          ...(query.minDailyRate !== undefined && {
            gte: query.minDailyRate,
          }),
          ...(query.maxDailyRate !== undefined && {
            lte: query.maxDailyRate,
          }),
        },
      }),
    };

    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;

    const orderBy: Prisma.VehicleOrderByWithRelationInput = {
      [query.sortBy ?? 'createdAt']: query.sortOrder ?? 'desc',
    };

    const [vehicles, total] = await this.prisma.$transaction([
      this.prisma.vehicle.findMany({
        where,
        skip,
        take: limit,
        orderBy: [
          orderBy,
          { id: 'asc' },
        ],
        select: {
          id: true,
          make: true,
          model: true,
          year: true,
          vehicleType: true,
          transmission: true,
          fuelType: true,
          seats: true,
          description: true,
          state: true,
          city: true,
          dailyRate: true,
          currency: true,
          images: {
            orderBy: {
              sortOrder: 'asc',
            },
            select: {
              id: true,
              url: true,
              sortOrder: true,
            },
          },
        },
      }),

      this.prisma.vehicle.count({ where }),
    ]);

    return {
      data: vehicles,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
        hasPreviousPage: page > 1,
      },
    };
  }
}
