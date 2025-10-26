import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CiudadService {
  constructor(private prisma: PrismaService) {}

  BuscarCiudades() {
    return this.prisma.ciudad.findMany({ orderBy: { id: 'asc' } });
  }

}