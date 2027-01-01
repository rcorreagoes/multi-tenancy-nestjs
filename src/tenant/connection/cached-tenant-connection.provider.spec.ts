import { Logger, ServiceUnavailableException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CachedTenantConnectionProvider } from './cached-tenant-connection.provider.js';

function fakeDataSource() {
  const dataSource = {
    initialize: vi.fn(() => Promise.resolve(dataSource as unknown)),
    destroy: vi.fn(() => Promise.resolve()),
  };
  return dataSource;
}

describe('CachedTenantConnectionProvider', () => {
  const create = vi.fn<(database: string) => DataSource>();
  let provider: CachedTenantConnectionProvider;

  beforeEach(() => {
    create.mockReset();
    create.mockImplementation(() => fakeDataSource() as unknown as DataSource);
    Logger.overrideLogger(false);
    provider = new CachedTenantConnectionProvider({ create });
  });

  it('abre uma única conexão para requisições simultâneas do mesmo tenant', async () => {
    const [first, second] = await Promise.all([
      provider.getConnection('acme'),
      provider.getConnection('acme'),
    ]);

    expect(first).toBe(second);
    expect(create).toHaveBeenCalledExactlyOnceWith('acme');
  });

  it('usa conexões diferentes para tenants diferentes', async () => {
    const [acme, globex] = await Promise.all([
      provider.getConnection('acme'),
      provider.getConnection('globex'),
    ]);

    expect(acme).not.toBe(globex);
  });

  it('responde 503 quando a conexão falha e tenta de novo na próxima', async () => {
    const broken = fakeDataSource();
    broken.initialize.mockRejectedValueOnce(new Error('sem conexão'));
    create.mockReturnValueOnce(broken as unknown as DataSource);

    await expect(provider.getConnection('acme')).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
    await expect(provider.getConnection('acme')).resolves.toBeDefined();
  });

  it('fecha todas as conexões ao encerrar', async () => {
    const acme = fakeDataSource();
    const globex = fakeDataSource();
    create
      .mockReturnValueOnce(acme as unknown as DataSource)
      .mockReturnValueOnce(globex as unknown as DataSource);
    await provider.getConnection('acme');
    await provider.getConnection('globex');

    await provider.onApplicationShutdown();

    expect(acme.destroy).toHaveBeenCalledOnce();
    expect(globex.destroy).toHaveBeenCalledOnce();
  });
});
