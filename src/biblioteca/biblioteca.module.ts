import { Module } from '@nestjs/common';
import { BibliotecaService } from './biblioteca.service';
import { BibliotecaController } from './biblioteca.controller';
import { DatabaseModule } from './database/database.module';
import { bibliotecaProviders } from './biblioteca.providers'; // importe o array

@Module({
  imports: [DatabaseModule],
  controllers: [BibliotecaController],
  providers: [
    BibliotecaService,    // só uma vez
    ...bibliotecaProviders // espalha o array, não passar como array dentro do array
  ],
})
export class BibliotecaModule {}
