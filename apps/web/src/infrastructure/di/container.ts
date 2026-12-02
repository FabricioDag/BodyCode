import { buildUseCases } from '../../application/useCases';
import { LocalStorageStore } from '../storage/LocalStorageStore';
import { LocalStorageAuthGateway } from '../gateways/LocalStorageAuthGateway';
import { LocalStorageMeasurementsGateway } from '../gateways/LocalStorageMeasurementsGateway';
import { LocalStorageConsentGateway } from '../gateways/LocalStorageConsentGateway';
import { LocalStorageShareCodeGateway } from '../gateways/LocalStorageShareCodeGateway';

export function createUseCases() {
  const store = new LocalStorageStore();
  return buildUseCases({
    auth: new LocalStorageAuthGateway(store),
    measurements: new LocalStorageMeasurementsGateway(store),
    consent: new LocalStorageConsentGateway(store),
    shareCode: new LocalStorageShareCodeGateway(store),
  });
}
