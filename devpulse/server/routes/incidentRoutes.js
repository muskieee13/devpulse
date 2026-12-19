import { Router } from 'express';
import {
  createIncident,
  deleteIncident,
  getIncidentById,
  getIncidents,
  updateIncident
} from '../controllers/incidentController.js';

const router = Router();

router.route('/').get(getIncidents).post(createIncident);
router.route('/:id').get(getIncidentById).patch(updateIncident).delete(deleteIncident);

export default router;
