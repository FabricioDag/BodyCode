import type { AuthGateway, RegisterAnonymousInput, RegisterIdentifiedInput } from '../../../application/ports/AuthGateway';
import type { User } from '../../../domain/entities';
import { DomainError } from '../../../domain/errors/DomainError';
import { LocalStorageStore, simulateLatency } from '../../storage/LocalStorageStore';

interface StoredAccount {
  user: User;
  salt: string;
  passwordHash: string;
}

const USERS_KEY = 'bodycode:users';
const SESSION_KEY = 'bodycode:session';

const ADJECTIVES = ['Sereno', 'Agil', 'Forte', 'Calmo', 'Veloz', 'Radiante', 'Zen', 'Firme', 'Leve', 'Vivo'];
const ANIMALS = ['Colibri', 'Tucano', 'Golfinho', 'Jaguar', 'Arara', 'Capivara', 'Falcao', 'Lobo', 'Tartaruga', 'Coruja'];

const pick = (list: string[]): string => list[Math.floor(Math.random() * list.length)];

async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(salt + password);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export class LocalStorageAuthGateway implements AuthGateway {
  constructor(private readonly store: LocalStorageStore) { }

  private accounts(): StoredAccount[] {
    return this.store.read<StoredAccount[]>(USERS_KEY, []);
  }

  private async createAccount(user: User, password: string): Promise<User> {
    const salt = crypto.randomUUID();
    const passwordHash = await hashPassword(password, salt);
    this.store.write(USERS_KEY, [...this.accounts(), { user, salt, passwordHash }]);
    this.store.write(SESSION_KEY, user.id);
    return user;
  }

  async registerIdentified(input: RegisterIdentifiedInput): Promise<User> {
    await simulateLatency();
    const email = input.email.trim().toLowerCase();
    const taken = this.accounts().some((a) => a.user.accountType === 'identified' && a.user.email.toLowerCase() === email);
    if (taken) throw new DomainError('EMAIL_IN_USE', 'Este e-mail já está cadastrado.', { email: 'E-mail já cadastrado.' });

    return this.createAccount(
      {
        id: crypto.randomUUID(),
        accountType: 'identified',
        firstName: input.firstName,
        lastName: input.lastName,
        email,
        createdAt: new Date().toISOString(),
      },
      input.password,
    );
  }

  async registerAnonymous(input: RegisterAnonymousInput): Promise<User> {
    await simulateLatency();
    if (this.nicknameTaken(input.nickname)) {
      throw new DomainError('NICKNAME_IN_USE', 'Este apelido já está em uso. Gere outro.', { nickname: 'Apelido em uso.' });
    }
    return this.createAccount(
      { id: crypto.randomUUID(), accountType: 'anonymous', nickname: input.nickname, createdAt: new Date().toISOString() },
      input.password,
    );
  }

  async generateNickname(): Promise<string> {
    await simulateLatency(80);
    let nickname: string;
    do {
      nickname = `${pick(ANIMALS)}${pick(ADJECTIVES)}${Math.floor(10 + Math.random() * 90)}`;
    } while (this.nicknameTaken(nickname));
    return nickname;
  }

  async login(identifier: string, password: string): Promise<User> {
    await simulateLatency();
    const id = identifier.trim().toLowerCase();
    const account = this.accounts().find((a) =>
      a.user.accountType === 'identified' ? a.user.email.toLowerCase() === id : a.user.nickname.toLowerCase() === id,
    );
    const invalid = new DomainError('INVALID_CREDENTIALS', 'E-mail/apelido ou senha incorretos.');
    if (!account) throw invalid;
    if ((await hashPassword(password, account.salt)) !== account.passwordHash) throw invalid;
    this.store.write(SESSION_KEY, account.user.id);
    return account.user;
  }

  async getCurrentUser(): Promise<User | null> {
    await simulateLatency(80);
    const sessionId = this.store.read<string | null>(SESSION_KEY, null);
    return this.accounts().find((a) => a.user.id === sessionId)?.user ?? null;
  }

  async logout(): Promise<void> {
    this.store.remove(SESSION_KEY);
  }

  private nicknameTaken(nickname: string): boolean {
    const n = nickname.toLowerCase();
    return this.accounts().some((a) => a.user.accountType === 'anonymous' && a.user.nickname.toLowerCase() === n);
  }
}
