export type AccountType = 'identified' | 'anonymous';

interface BaseUser {
  id: string;
  createdAt: string;
}

export interface IdentifiedUser extends BaseUser {
  accountType: 'identified';
  firstName: string;
  lastName?: string;
  email: string;
}

export interface AnonymousUser extends BaseUser {
  accountType: 'anonymous';
  nickname: string;
}

export type User = IdentifiedUser | AnonymousUser;

export function getDisplayName(user: User): string {
  return user.accountType === 'anonymous' ? user.nickname : user.firstName;
}
