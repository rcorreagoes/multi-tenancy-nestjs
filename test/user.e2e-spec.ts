import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import type { Server } from 'node:http';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';

// Dados criados em docker/postgres/init/01-seed.sql
const acme = [
  { id: 1, name: 'Ana (Acme)' },
  { id: 2, name: 'Bruno (Acme)' },
];
const globex = [{ id: 1, name: 'Carla (Globex)' }];

describe('GET /user', () => {
  let app: INestApplication<Server>;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication();
    await app.listen(0);
  });

  afterAll(() => app?.close());

  const getUsers = (sys: string) =>
    request(app.getHttpServer()).get('/user').set('sys', sys);

  it('não mistura os tenants em requisições simultâneas', async () => {
    const hosts = Array.from({ length: 60 }, (_, index) =>
      index % 2 ? 'acme.local' : 'globex.local',
    );

    const responses = await Promise.all(hosts.map((host) => getUsers(host)));

    responses.forEach((response, index) => {
      expect(response.status).toBe(200);
      expect(response.body).toEqual(
        hosts[index] === 'acme.local' ? acme : globex,
      );
    });
  });

  it('responde 400 sem o header', async () => {
    await request(app.getHttpServer()).get('/user').expect(400);
  });

  it('responde 404 para um tenant inexistente', async () => {
    await getUsers('desconhecido.local').expect(404);
  });
});
