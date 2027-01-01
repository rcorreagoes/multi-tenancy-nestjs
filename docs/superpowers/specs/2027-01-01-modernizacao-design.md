# Modernização do projeto multitenant

**Objetivo:** projeto de estudo que qualquer pessoa clone, execute com um comando e use para entender multitenancy com NestJS.

## Escopo
- Dependências nas versões atuais (ou a maior compatível, com o motivo registrado).
- Correção do vazamento entre tenants causado pela conexão em variável global.
- Responsabilidades separadas: identificar o tenant, buscá-lo, gerenciar conexões, acessar usuários. Dependências via interfaces.
- `GET /user` e o header `sys` mantidos; a senha deixa de ser devolvida. Header ausente: 400. Tenant inexistente: 404.
- Configuração por variáveis de ambiente validadas; TypeScript estrito; Swagger.
- Vitest (unitários e e2e, incluindo requisições simultâneas de tenants diferentes).
- Docker Compose com PostgreSQL, API, dois tenants e usuários de exemplo. README em português.

**Fora do escopo:** cadastro de tenants e usuários, autenticação.

## Abordagens
1. **Um banco por tenant com cache de conexões (escolhida):** preserva a essência do projeto e isola os dados.
2. Coluna `tenant_id`: mais simples de operar, mas muda a essência do projeto.
3. Corrigir só a variável global: menor mudança, mas não atende ao SOLID.
