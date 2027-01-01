import type { Tenant } from './tenant.entity.js';

export abstract class TenantRepository {
  abstract findByHost(host: string): Promise<Tenant | null>;
}
