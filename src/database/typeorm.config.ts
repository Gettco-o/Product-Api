import 'dotenv/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSourceOptions } from 'typeorm';
import { Category } from '../categories/entities/category.entity';
import { Product } from '../products/entities/product.entity';
import { User } from '../users/entities/user.entity';

// i wanna use my remote db uri from .env file, so i will use the following code to parse it

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  url: process.env.DB_URI,
  entities: [User, Product, Category],
  synchronize: false,
};

export const typeOrmConfig: TypeOrmModuleOptions = dataSourceOptions;
