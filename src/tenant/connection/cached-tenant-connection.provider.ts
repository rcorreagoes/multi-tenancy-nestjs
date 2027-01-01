import {
  Injectable,
  Logger,
  type OnApplicationShutdown,
  ServiceUnavailableException,
} from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { TenantConnectionProvider } from './tenant-connection.provider.js';
import { TenantDataSourceFactory } from './tenant-data-source.factory.js';

@Injectable()
export class CachedTenantConnectionProvider
  extends TenantConnectionProvider
  implements OnApplicationShutdown
{
  private readonly logger = new Logger(CachedTenantConnectionProvider.name);

  // Guarda a Promise, e não a conexão pronta, para que requisições simultâneas
  // do mesmo tenant aguardem uma única abertura.
  private readonly connections = new Map<string, Promise<DataSource>>();

  constructor(private readonly factory: TenantDataSourceFactory) {
    super();
  }

  getConnection(database: string): Promise<DataSource> {
    const cached = this.connections.get(database);
    if (cached) return cached;

    const connection = this.open(database);
    this.connections.set(database, connection);
    return connection;
  }

  async onApplicationShutdown(): Promise<void> {
    const opened = await Promise.allSettled(this.connections.values());
    this.connections.clear();
    await Promise.all(
      opened
        .filter((result) => result.status === 'fulfilled')
        .map((result) => result.value.destroy()),
    );
  }

  private async open(database: string): Promise<DataSource> {
    try {
      return await this.factory.create(database).initialize();
    } catch (error) {
      // Sem isto, uma falha momentânea bloquearia o tenant até reiniciar a API.
      this.connections.delete(database);
      this.logger.error(
        `Falha ao conectar ao banco "${database}"`,
        error instanceof Error ? error.stack : String(error),
      );
      throw new ServiceUnavailableException('Banco do tenant indisponível');
    }
  }
}
