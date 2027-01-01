import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { Request } from 'express';
import type { DataSource } from 'typeorm';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Tenant } from './catalog/tenant.entity.js';
import { HeaderTenantIdentifier } from './identification/header-tenant-identifier.js';
import { TenantConnectionResolver } from './tenant-connection.resolver.js';

const requestWith = (sys?: string) =>
  ({
    header: (name: string) => (name === 'sys' ? sys : undefined),
  }) as unknown as Request;

describe('TenantConnectionResolver', () => {
  const connection = {} as DataSource;
  const findByHost = vi.fn<(host: string) => Promise<Tenant | null>>();
  const getConnection = vi.fn<(database: string) => Promise<DataSource>>();
  const resolver = new TenantConnectionResolver(
    new HeaderTenantIdentifier(),
    { findByHost },
    { getConnection },
  );

  beforeEach(() => {
    findByHost.mockReset();
    getConnection.mockReset().mockResolvedValue(connection);
  });

  it('devolve a conexão do banco do tenant', async () => {
    findByHost.mockResolvedValue({ host: 'acme.local', name: 'acme' });

    await expect(resolver.resolve(requestWith(' acme.local '))).resolves.toBe(
      connection,
    );
    expect(findByHost).toHaveBeenCalledWith('acme.local');
    expect(getConnection).toHaveBeenCalledWith('acme');
  });

  it.each([undefined, '', '   '])('rejeita o header %j', async (sys) => {
    await expect(resolver.resolve(requestWith(sys))).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(findByHost).not.toHaveBeenCalled();
  });

  it('rejeita um tenant inexistente sem abrir conexão', async () => {
    findByHost.mockResolvedValue(null);

    await expect(resolver.resolve(requestWith('x'))).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(getConnection).not.toHaveBeenCalled();
  });
});
