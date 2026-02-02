import { Request, Response } from 'express';
import EventService from '../services/EventService';
import asyncHandler from '../utils/asyncHandler';

class EventController {
    createEvent = asyncHandler(async (req: Request, res: Response): Promise<void> => {
        const event = await EventService.createEvent(req.body);
        res.status(201).json({
            success: true,
            message: 'Event created successfully',
            data: event
        });
    });

    getAllEvents = asyncHandler(async (req: Request, res: Response): Promise<void> => {
        const { search, category, isActive, startDate, endDate, sortBy, sortOrder } = req.query;

        const query = {
            search: search as string,
            category: category as string,
            isActive: isActive ? isActive === 'true' : undefined,
            startDate: startDate ? new Date(startDate as string) : undefined,
            endDate: endDate ? new Date(endDate as string) : undefined,
            sortBy: sortBy as string,
            sortOrder: sortOrder as 'asc' | 'desc'
        };

        const events = await EventService.getAllEvents(query);
        res.status(200).json({
            success: true,
            count: events.length,
            data: events
        });
    });

    getEventById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
        const event = await EventService.getEventById(req.params.id);
        res.status(200).json({
            success: true,
            data: event
        });
    });

    updateEvent = asyncHandler(async (req: Request, res: Response): Promise<void> => {
        const event = await EventService.updateEvent(req.params.id, req.body);
        res.status(200).json({
            success: true,
            message: 'Event updated successfully',
            data: event
        });
    });

    deleteEvent = asyncHandler(async (req: Request, res: Response): Promise<void> => {
        const event = await EventService.deleteEvent(req.params.id);
        res.status(200).json({
            success: true,
            message: 'Event deleted successfully',
            data: event
        });
    });
}

export default new EventController();
