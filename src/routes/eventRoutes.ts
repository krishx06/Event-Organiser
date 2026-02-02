import { Router } from 'express';
import EventController from '../controllers/EventController';

const router = Router();

router.route('/')
    .get(EventController.getAllEvents)
    .post(EventController.createEvent);

router.route('/:id')
    .get(EventController.getEventById)
    .put(EventController.updateEvent)
    .delete(EventController.deleteEvent);

export default router;
