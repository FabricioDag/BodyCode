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

import { SupabaseAccountGateway } from '../infra/gateways/SupabaseAccountGateway';
import { DeleteAccount } from '../application/usecases/DeleteAccount';
import { AccountController } from './controllers/AccountController';
import { DeleteMeasurements } from '../application/usecases/DeleteMeasurements';
import { sharedMeasurementsLimiter } from './middlewares/RateLimitMiddleware';

const router = Router();

// Dependency injection
const shareCodeGateway = new SupabaseShareCodeGateway();

//
const consentGateway = new SupabaseConsentGateway();

const getConsent = new GetConsent(consentGateway);
const acceptConsent = new AcceptConsent(consentGateway);

const consentController = new ConsentController(
    getConsent,
    acceptConsent
);

//
const measurementsGateway = new SupabaseMeasurementsGateway();

const getMeasurements = new GetMeasurements(measurementsGateway);
const saveMeasurements = new SaveMeasurements(measurementsGateway);
const deleteMeasurements = new DeleteMeasurements(
    measurementsGateway,
    shareCodeGateway
);

const measurementsController = new MeasurementsController(
    getMeasurements,
    saveMeasurements,
    deleteMeasurements
);

//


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

//
const accountGateway = new SupabaseAccountGateway();

const deleteAccount = new DeleteAccount(accountGateway);

const accountController = new AccountController(
    deleteAccount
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

router.delete(
    '/measurements',
    authMiddleware,
    measurementsController.delete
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
    sharedMeasurementsLimiter,
    shareCodeController.getMeasurements
);

router.delete(
    '/share-code',
    authMiddleware,
    shareCodeController.revoke
);

//Account routes
router.delete(
    '/account',
    authMiddleware,
    accountController.delete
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