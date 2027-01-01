# Plano de implementação: modernização

**Objetivo:** executar o [desenho aprovado](../specs/2027-01-01-modernizacao-design.md).
**Arquitetura:** provider de escopo de requisição resolve o tenant e devolve a conexão do cache; as classes dependem de abstrações.

## Restrições
- TypeScript 6.0 (o `typescript-eslint` exige `<6.1.0`). Node `>=22.22.3`. Vitest, sem Jest.
- Porta do PostgreSQL no host: 5435, para não conflitar com um PostgreSQL local.

## Tarefas
- [x] 1. Dependências, ESM, TypeScript estrito, ESLint flat config, Vitest.
- [x] 2. `config/environment.ts`: `validateEnvironment(config)`; testa padrões, obrigatórios e booleano inválido.
- [x] 3. Tenant: `TenantIdentifier`, `TenantRepository`, `TenantDataSourceFactory`, `TenantConnectionProvider` e implementações. Testa header ausente (400), tenant inexistente (404), uma só conexão sob concorrência, nova tentativa após falha e fechamento ao encerrar.
- [x] 4. Usuário: `UserRepository`, serviço, controller e `UserResponseDto` sem senha.
- [x] 5. Docker, dados de exemplo e e2e com requisições simultâneas de dois tenants.
- [x] 6. README e verificação completa a partir de uma cópia limpa.
