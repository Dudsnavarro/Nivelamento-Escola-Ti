
import { DataSource } from 'typeorm';

export const databaseProviders = [
  {
    provide: 'DATA_SOURCE',
    useFactory: async () => {
      const dataSource = new DataSource({
         type: 'postgres',
         host: 'localhost', // ou 127.0.0.1
          port: 5432,        // porta padrão do PostgreSQL
         username: 'postgres', // seu usuário
         password: 'Eduwar343!', // senha configurada no PostgreSQL
         database: 'Nivelamento', // nome do seu banco no print
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        synchronize: true, // cuidado em produção
      });

      return dataSource.initialize();
    },
  },
];
