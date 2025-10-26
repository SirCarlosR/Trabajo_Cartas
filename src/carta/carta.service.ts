import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CartaService {
  constructor(private prisma: PrismaService) {}

  async BuscarCartas() {
    return this.prisma.carta.findMany({
      include: { tipo: true, ciudad: true },
      orderBy: { id: 'asc' },
    });
  }
}