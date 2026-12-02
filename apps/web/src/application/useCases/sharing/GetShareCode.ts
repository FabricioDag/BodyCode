import type { ShareCodeGateway } from '../../ports/ShareCodeGateway';
import type { ShareCode } from '../../../domain/entities';

export class GetShareCode {
  constructor(private readonly shareCode: ShareCodeGateway) {}
  execute(userId: string): Promise<ShareCode | null> {
    return this.shareCode.get(userId);
  }
}
