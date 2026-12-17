import type { ShareCodeGateway } from '../../../application/ports/ShareCodeGateway';
import type { ShareCode } from '../../../domain/entities';
import { LocalStorageStore, simulateLatency } from '../../storage/LocalStorageStore';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sem caracteres ambíguos (0/O, 1/I)

function randomChunk(size: number): string {
  const bytes = crypto.getRandomValues(new Uint8Array(size));
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('');
}

export class LocalStorageShareCodeGateway implements ShareCodeGateway {
  constructor(private readonly store: LocalStorageStore) { }

  private key = (userId: string) => `bodycode:sharecode:${userId}`;

  async get(userId: string): Promise<ShareCode | null> {
    await simulateLatency(80);
    return this.store.read<ShareCode | null>(this.key(userId), null);
  }

  async generate(userId: string): Promise<ShareCode> {
    await simulateLatency(400);
    const shareCode: ShareCode = {
      code: `BC-${randomChunk(4)}-${randomChunk(4)}`,
      generatedAt: new Date().toISOString(),
    };
    this.store.write(this.key(userId), shareCode);
    return shareCode;
  }

  async revoke(userId: string): Promise<void> {
    await simulateLatency(200);
    this.store.remove(this.key(userId));
  }
}
