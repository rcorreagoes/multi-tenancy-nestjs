import { BadRequestException, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { TenantIdentifier } from './tenant-identifier.js';

export const TENANT_HEADER = 'sys';

@Injectable()
export class HeaderTenantIdentifier extends TenantIdentifier {
  identify(request: Request): string {
    const host = request.header(TENANT_HEADER)?.trim();

    if (!host) {
      throw new BadRequestException(
        `O header "${TENANT_HEADER}" é obrigatório`,
      );
    }

    return host;
  }
}
