import { Test } from '@nestjs/testing';
import { describe, expect, it } from 'vitest';
import { UserController } from './user.controller.js';
import { UserRepository } from './user.repository.js';
import { UserService } from './user.service.js';

describe('UserController', () => {
  it('lista os usuários sem expor a senha', async () => {
    const module = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        UserService,
        {
          provide: UserRepository,
          useValue: {
            findAll: () =>
              Promise.resolve([{ id: 1, name: 'Ana', password: 'segredo' }]),
          },
        },
      ],
    }).compile();

    await expect(module.get(UserController).findAll()).resolves.toEqual([
      { id: 1, name: 'Ana' },
    ]);
  });
});
