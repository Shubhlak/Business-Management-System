import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'Root',
  database: process.env.DB_NAME || 'nestjs_app',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: true,        // Creates tables automatically in dev
  logging: true,
  timezone: '+05:30',        // Optional: for India time
};