import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TipoService {
  constructor(private prisma: PrismaService) {}

  BuscarTipos() {
    return this.prisma.tipo.findMany({ orderBy: { id: 'asc' } });
  }

  UnTipo(id: number) {
    return this.prisma.tipo.findUnique({ where: { id } });
  }
}
