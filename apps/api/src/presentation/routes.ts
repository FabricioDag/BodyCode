import { Router } from 'express';

import { authMiddleware } from './middlewares/AuthMiddleware';
import { MeasurementsController } from './controllers/MeasurementsController';

import { SupabaseMeasurementsGateway } from '../infra/gateways/SupabaseMeasurementsGateway';
import { GetMeasurements } from '../application/usecases/GetMeasurements';
import { SaveMeasurements } from '../application/usecases/SaveMeasurements';

import { SupabaseConsentGateway } from '../infra/gateways/SupabaseConsentGateway';
import { GetConsent } from '../application/usecases/GetConsent';
import { AcceptConsent } from '../application/usecases/AcceptConsent';
import { ConsentController } from './controllers/ConsentController';

import { SupabaseShareCodeGateway } from '../infra/gateways/SupabaseShareCodeGateway';
import { GetShareCode } from '../application/usecases/GetShareCode';
import { GenerateShareCode } from '../application/usecases/GenerateShareCode';
import { GetSharedMeasurements } from '../application/usecases/GetSharedMeasurements';
import { ShareCodeController } from './controllers/ShareCodeController';
import { RevokeShareCode } from '../application/usecases/RevokeShareCode';

const router = Router();

// Dependency injection
//
const measurementsGateway = new SupabaseMeasurementsGateway();

const getMeasurements = new GetMeasurements(measurementsGateway);
const saveMeasurements = new SaveMeasurements(measurementsGateway);

const measurementsController = new MeasurementsController(
    getMeasurements,
    saveMeasurements
);

//
const consentGateway = new SupabaseConsentGateway();

const getConsent = new GetConsent(consentGateway);
const acceptConsent = new AcceptConsent(consentGateway);

const consentController = new ConsentController(
    getConsent,
    acceptConsent
);

//
const shareCodeGateway = new SupabaseShareCodeGateway();

const getShareCode = new GetShareCode(
    shareCodeGateway
);

const generateShareCode = new GenerateShareCode(
    shareCodeGateway,
    consentGateway,
    measurementsGateway
);

const getSharedMeasurements = new GetSharedMeasurements(
    shareCodeGateway,
    measurementsGateway
);

const revokeShareCode = new RevokeShareCode(
    shareCodeGateway
);

const shareCodeController = new ShareCodeController(
    getShareCode,
    generateShareCode,
    getSharedMeasurements,
    revokeShareCode
);

// Measurements routes
router.get(
    '/measurements',
    authMiddleware,
    measurementsController.get
);

router.put(
    '/measurements',
    authMiddleware,
    measurementsController.save
);

// Consent routes
router.get(
    '/consent',
    authMiddleware,
    consentController.get
);

router.put(
    '/consent',
    authMiddleware,
    consentController.save
);

// Share code routes

router.get(
    '/share-code',
    authMiddleware,
    shareCodeController.get
);

router.post(
    '/share-code',
    authMiddleware,
    shareCodeController.generate
);

router.post(
    '/shared-measurements',
    shareCodeController.getMeasurements
);

router.delete(
    '/share-code',
    authMiddleware,
    shareCodeController.revoke
);

console.log('Registered routes:');

router.stack.forEach((layer) => {
    if (layer.route) {
        console.log(
            layer.route.path,
        );
    }
});

export default router;