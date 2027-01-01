import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { createDatabaseOptions } from './config/database-options.js';
import { Environment, validateEnvironment } from './config/environment.js';
import { TenantModule } from './tenant/tenant.module.js';
import { User } from './user/user.entity.js';
import { UserModule } from './user/user.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnvironment }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Environment, true>) => ({
        ...createDatabaseOptions(
          config,
          config.get('DB_DATABASE', { infer: true }),
        ),
        autoLoadEntities: true,
      }),
    }),
    TenantModule.forRoot([User]),
    UserModule,
  ],
})
export class AppModule {}
