import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { CartaModule } from './carta/carta.module';
import { CiudadModule } from './ciudad/ciudad.module';
import { TipoModule } from './tipo/tipo.module';

@Module({
  imports: [PrismaModule, CartaModule, CiudadModule, TipoModule],
})
export class AppModule {}
