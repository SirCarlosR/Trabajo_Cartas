import { Controller, Get} from '@nestjs/common';
import { CartaService } from './carta.service';

@Controller('cartas')
export class CartaController {
  constructor(private readonly cartaService: CartaService) {}

  @Get()
  BuscarCartas() {
    return this.cartaService.BuscarCartas();
  }

  
}