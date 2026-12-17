import { Router } from 'express';

import { authMiddleware } from './middlewares/AuthMiddleware';
import { MeasurementsController } from './controllers/MeasurementsController';

import { SupabaseMeasurementsGateway } from '../infra/gateways/SupabaseMeasurementsGateway';

import { GetMeasurements } from '../application/usecases/GetMeasurements';
import { SaveMeasurements } from '../application/usecases/SaveMeasurements';

import { SupabaseConsentGateway } from '../infra/gateways/SupabaseConsentGateway';
import { GetConsent } from '../application/usecases/GetConsent';
import { ConsentController } from './controllers/ConsentController';

const router = Router();

// Dependency injection
const measurementsGateway = new SupabaseMeasurementsGateway();

const getMeasurements = new GetMeasurements(measurementsGateway);
const saveMeasurements = new SaveMeasurements(measurementsGateway);

const measurementsController = new MeasurementsController(
    getMeasurements,
    saveMeasurements
);

const consentGateway = new SupabaseConsentGateway();

const getConsent = new GetConsent(consentGateway);

const consentController = new ConsentController(
    getConsent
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

router.get(
    '/consent',
    authMiddleware,
    consentController.get
);

export default router;