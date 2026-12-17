import type { AuthGateway } from '../ports/AuthGateway';
import type { MeasurementsGateway } from '../ports/MeasurementsGateway';
import type { ConsentGateway } from '../ports/ConsentGateway';
import type { ShareCodeGateway } from '../ports/ShareCodeGateway';
import { RegisterIdentifiedUser } from './auth/RegisterIdentifiedUser';
import { RegisterAnonymousUser } from './auth/RegisterAnonymousUser';
import { GenerateNickname } from './auth/GenerateNickname';
import { Login } from './auth/Login';
import { GetCurrentUser } from './auth/GetCurrentUser';
import { Logout } from './auth/Logout';
import { GetMeasurements } from './measurements/GetMeasurements';
import { SaveMeasurements } from './measurements/SaveMeasurements';
import { GetConsent } from './consent/GetConsent';
import { AcceptConsent } from './consent/AcceptConsent';
import { GetShareCode } from './sharing/GetShareCode';
import { GenerateShareCode } from './sharing/GenerateShareCode';
import { RevokeShareCode } from './sharing/RevokeShareCode';
import type { AccountGateway } from '../ports/AccountGateway';
import { DeleteAccount } from './auth/DeleteAccount';
import { DeleteMeasurements } from './measurements/DeleteMeasurements';

export interface Gateways {
  auth: AuthGateway;
  measurements: MeasurementsGateway;
  consent: ConsentGateway;
  shareCode: ShareCodeGateway;
  account: AccountGateway;
}

export function buildUseCases(g: Gateways) {
  return {
    registerIdentified: new RegisterIdentifiedUser(g.auth),
    registerAnonymous: new RegisterAnonymousUser(g.auth),
    generateNickname: new GenerateNickname(g.auth),
    login: new Login(g.auth),
    getCurrentUser: new GetCurrentUser(g.auth),
    logout: new Logout(g.auth),
    getMeasurements: new GetMeasurements(g.measurements),
    saveMeasurements: new SaveMeasurements(g.measurements, g.consent),
    deleteMeasurements: new DeleteMeasurements(g.measurements),
    getConsent: new GetConsent(g.consent),
    acceptConsent: new AcceptConsent(g.consent),
    getShareCode: new GetShareCode(g.shareCode),
    generateShareCode: new GenerateShareCode(g.shareCode, g.measurements),
    revokeShareCode: new RevokeShareCode(g.shareCode),
    deleteAccount: new DeleteAccount(g.account),
  };
}

export type UseCases = ReturnType<typeof buildUseCases>;
