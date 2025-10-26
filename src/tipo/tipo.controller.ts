import { Controller, Get, Param } from '@nestjs/common';
import { TipoService } from './tipo.service';

@Controller('tipos')
export class TipoController {
  constructor(private readonly tipoService: TipoService) {}

  @Get()
  Tipos() {
    return this.tipoService.BuscarTipos();
  }

  @Get(':id')
  Tipo(@Param('id') id: string) {
    return this.tipoService.UnTipo(Number(id));
  }
}