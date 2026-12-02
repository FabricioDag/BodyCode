export const CONSENT_VERSION = '2026-11';

export interface Consent {
  version: string;
  termsAcceptedAt: string;
  cookiesAcceptedAt: string;
}
