import { buildUseCases } from '../../application/useCases';
//import { LocalStorageStore } from '../storage/LocalStorageStore';
// import { LocalStorageAuthGateway } from '../gateways/LocalStorageAuthGateway';
// import { LocalStorageMeasurementsGateway } from '../gateways/LocalStorageMeasurementsGateway';
//import { LocalStorageConsentGateway } from '../gateways/LocalStorageConsentGateway';
//import { LocalStorageShareCodeGateway } from '../gateways/LocalStorageShareCodeGateway';
import { SupabaseAuthGateway } from '../gateways/SupabaseAuthGateway';
import { HttpMeasurementsGateway } from '../gateways/HttpMeasurementsGateway';
import { HttpConsentGateway } from '../gateways/HttpConsentGateway';
import { HttpShareCodeGateway } from '../gateways/HttpShareCodeGateway';
import { HttpAccountGateway } from '../gateways/HttpAccountGateway';

export function createUseCases() {
  //const store = new LocalStorageStore();
  return buildUseCases({
    //auth: new LocalStorageAuthGateway(store),
    auth: new SupabaseAuthGateway(),
    //measurements: new LocalStorageMeasurementsGateway(store),
    measurements: new HttpMeasurementsGateway(),
    //consent: new LocalStorageConsentGateway(store),
    consent: new HttpConsentGateway(),
    //shareCode: new LocalStorageShareCodeGateway(store),
    shareCode: new HttpShareCodeGateway(),
    account: new HttpAccountGateway(),
  });
}
