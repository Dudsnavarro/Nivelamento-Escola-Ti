import { Module } from '@nestjs/common';
import { BibliotecaModule } from './biblioteca/biblioteca.module';


@Module({
  imports: [BibliotecaModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
