import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Estado } from './entities/estado.entity';
import { Cidade } from './entities/cidade.entity';

const isProduction = process.env.NODE_ENV === 'production';
const defaultDatabase = process.env.DB_DATABASE || 'estados_cidades';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: defaultDatabase,
  synchronize: !isProduction && process.env.DB_SYNCHRONIZE !== 'false',
  logging: !isProduction && process.env.DB_LOGGING === 'true',
  entities: [Estado, Cidade],
  migrations: [],
  subscribers: [],
});
