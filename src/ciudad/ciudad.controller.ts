import { Controller, Get} from '@nestjs/common';
import { CiudadService } from './ciudad.service';

@Controller('ciudades')
export class CiudadController {
  constructor(private readonly ciudadService: CiudadService) {}

  @Get()
  BuscarCiudades() {
    return this.ciudadService.BuscarCiudades();
  }
  
}