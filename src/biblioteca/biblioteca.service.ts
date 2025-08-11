import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Biblioteca } from './schema/biblioteca.entity';
import { CreateBibliotecaDto } from './dto/create-biblioteca.dto';
import { UpdateBibliotecaDto } from './dto/update-biblioteca.dto';

@Injectable()
export class BibliotecaService {
  constructor(
    @Inject('BIBLIOTECA_REPOSITORY')
    private bibliotecaRepository: Repository<Biblioteca>,
  ) {}

  private convertToBiblioteca(createBibliotecaDto: CreateBibliotecaDto): Biblioteca {
    const biblioteca = new Biblioteca();
    biblioteca.Autor = createBibliotecaDto.Autor;
    biblioteca.Nome = createBibliotecaDto.Nome;
    biblioteca.Serial = createBibliotecaDto.Serial;
    biblioteca.id = createBibliotecaDto.id;
    return biblioteca;
  }

  async create(createBibliotecaDto: CreateBibliotecaDto) {
    const biblioteca = this.convertToBiblioteca(createBibliotecaDto);
    return await this.bibliotecaRepository.save(biblioteca);
  }

  async findAll() {
    return await this.bibliotecaRepository.find();
  }

  async findOne(id: string) {
    return await this.bibliotecaRepository.findOneBy({ id });
  }

  async update(id: string, updateBibliotecaDto: UpdateBibliotecaDto) {
    await this.bibliotecaRepository.update(id, updateBibliotecaDto);
    return this.findOne(id);
  }

  async remove(id: string) {
    const item = await this.findOne(id);
    if (item) {
      await this.bibliotecaRepository.delete(id);
      return true;
    }
    return false;
  }
}
