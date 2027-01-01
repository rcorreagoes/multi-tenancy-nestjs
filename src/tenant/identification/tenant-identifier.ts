import type { Request } from 'express';

/** Descobre qual tenant fez a requisição (header, subdomínio, token...). */
export abstract class TenantIdentifier {
  abstract identify(request: Request): string;
}
