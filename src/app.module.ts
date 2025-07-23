import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { ProductsModule } from './products/products.module';
import { StockMovementsModule } from './stock_movements/stock_movements.module';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Role } from './roles/entities/role.entity';
import { Supplier } from './suppliers/entities/supplier.entity';
import { StockMovement } from './stock_movements/entities/stock_movement.entity';
import { Product } from './products/entities/product.entity';
import { User } from './users/entities/user.entity';

@Module({
  imports: [
    UsersModule,
    RolesModule,
    SuppliersModule,
    ProductsModule,
    StockMovementsModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [Role, Supplier, StockMovement, Product, User],
        synchronize: false,
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
