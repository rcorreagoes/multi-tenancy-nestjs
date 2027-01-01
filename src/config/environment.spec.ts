import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { validateEnvironment } from './environment.js';

const required = {
  DB_HOST: 'localhost',
  DB_USERNAME: 'app',
  DB_PASSWORD: 'secret',
  DB_DATABASE: 'tenant',
};

describe('validateEnvironment', () => {
  it('aplica os valores padrão', () => {
    expect(validateEnvironment(required)).toMatchObject({
      PORT: 3000,
      DB_PORT: 5432,
      DB_SYNCHRONIZE: false,
    });
  });

  it('converte números e booleanos', () => {
    expect(
      validateEnvironment({
        ...required,
        DB_PORT: '5435',
        DB_SYNCHRONIZE: 'true',
      }),
    ).toMatchObject({ DB_PORT: 5435, DB_SYNCHRONIZE: true });
  });

  it('trata "false" como falso', () => {
    const environment = validateEnvironment({
      ...required,
      DB_SYNCHRONIZE: 'false',
    });
    expect(environment.DB_SYNCHRONIZE).toBe(false);
  });

  it.each([
    ['DB_HOST', undefined],
    ['DB_PASSWORD', ''],
    ['DB_PORT', 'abc'],
    ['DB_SYNCHRONIZE', 'sim'],
  ])('rejeita %s = %s', (name, value) => {
    expect(() => validateEnvironment({ ...required, [name]: value })).toThrow(
      name,
    );
  });
});
