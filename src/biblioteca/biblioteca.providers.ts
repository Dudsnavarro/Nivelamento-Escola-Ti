
import { DataSource } from 'typeorm';
import { Biblioteca } from './schema/biblioteca.entity';

export const bibliotecaProviders = [
  {
    provide: 'BIBLIOTECA_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Biblioteca),
    inject: ['DATA_SOURCE'],
  },
];
