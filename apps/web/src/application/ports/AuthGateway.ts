import type { User } from '../../domain/entities';

export interface RegisterIdentifiedInput {
  firstName: string;
  lastName?: string;
  email: string;
  password: string;
}

export interface RegisterAnonymousInput {
  nickname: string;
  password: string;
}

export interface AuthGateway {
  registerIdentified(input: RegisterIdentifiedInput): Promise<User>;
  registerAnonymous(input: RegisterAnonymousInput): Promise<User>;
  generateNickname(): Promise<string>;
  login(identifier: string, password: string): Promise<User>;
  getCurrentUser(): Promise<User | null>;
  logout(): Promise<void>;
}
