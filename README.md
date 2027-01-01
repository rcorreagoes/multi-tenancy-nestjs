# NestJS Multitenant

Exemplo de multitenancy com NestJS, TypeORM e PostgreSQL em que **cada tenant tem o próprio banco de dados**.

## Executar com Docker

Você só precisa do Docker.

```bash
docker compose up --build
```

A API fica em `http://localhost:3000` e a documentação Swagger em `http://localhost:3000/docs`. O banco já vem com dois tenants de exemplo:

```bash
curl -H 'sys: acme.local' http://localhost:3000/user
# [{"id":1,"name":"Ana (Acme)"},{"id":2,"name":"Bruno (Acme)"}]

curl -H 'sys: globex.local' http://localhost:3000/user
# [{"id":1,"name":"Carla (Globex)"}]
```

Se a porta 3000 ou 5435 estiver ocupada, escolha outras:

```bash
API_HOST_PORT=3001 DB_HOST_PORT=5440 docker compose up --build
```

`docker compose down` para tudo. Com `-v`, apaga também os dados, e os exemplos são recriados na próxima execução.

## Desenvolver localmente

Requer Node.js 22.22.3 ou superior (24 recomendado).

```bash
cp .env.example .env
npm install
docker compose up -d db
npm run start:dev
```

| Comando | O que faz |
| --- | --- |
| `npm test` | Testes unitários (Vitest) |
| `npm run test:e2e` | Testes e2e; precisa do `db` em execução com os dados de exemplo |
| `npm run test:cov` | Cobertura |
| `npm run lint` | ESLint |
| `npm run typecheck` | Verificação de tipos |

## Como funciona

1. O cliente envia o header `sys`.
2. `TenantIdentifier` lê o identificador da requisição.
3. `TenantRepository` busca o tenant no banco central (`tenant`).
4. `TenantConnectionProvider` devolve a conexão daquele banco, aberta uma única vez e reutilizada.
5. Os repositórios recebem essa conexão por `TENANT_CONNECTION`, que tem escopo de requisição. Por isso, requisições simultâneas não se misturam.

| Resposta | Quando |
| --- | --- |
| 400 | Header `sys` ausente |
| 404 | Tenant não encontrado |
| 503 | Banco do tenant indisponível |

> O header `sys` identifica o tenant, mas **não autentica** ninguém. Em um sistema real, valide se o usuário pertence ao tenant.

### SOLID no projeto

- **Responsabilidade única:** identificar, buscar, conectar e consultar ficam em classes separadas.
- **Aberto/fechado:** para identificar o tenant por subdomínio, crie outro `TenantIdentifier` e troque-o no `TenantModule`. O resto não muda.
- **Substituição de Liskov:** os testes usam implementações falsas no lugar das reais.
- **Segregação de interfaces:** cada abstração tem um único método.
- **Inversão de dependência:** os serviços dependem de classes abstratas, e os módulos escolhem a implementação.

## Adicionar um tenant

Crie o banco, as tabelas e o registro no banco central:

```bash
docker compose exec db psql -U app -d tenant \
  -c 'CREATE DATABASE initech' \
  -c "INSERT INTO tenant (host, name) VALUES ('initech.local', 'initech')"
docker compose exec db psql -U app -d initech \
  -c 'CREATE TABLE "user" (id serial PRIMARY KEY, name varchar(50) NOT NULL, password varchar(200))'
```

Com `DB_SYNCHRONIZE=true`, o TypeORM cria as tabelas sozinho. Não use essa opção em produção.

## Licença

[MIT](LICENSE)
