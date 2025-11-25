import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { databaseConfig } from '../config/database.config';

export const typeOrmConfig = databaseConfig as TypeOrmModuleOptions;