import Event, { IEvent } from '../models/Event';
import ApiError from '../utils/ApiError';

interface EventQuery {
    search?: string;
    category?: string;
    isActive?: boolean;
    startDate?: Date;
    endDate?: Date;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

class EventService {
    async createEvent(eventData: Partial<IEvent>): Promise<IEvent> {
        const event = new Event(eventData);
        await event.save();
        return event;
    }

    async getAllEvents(query: EventQuery): Promise<IEvent[]> {
        const filter: any = {};

        if (query.search) {
            filter.$or = [
                { title: { $regex: query.search, $options: 'i' } },
                { description: { $regex: query.search, $options: 'i' } }
            ];
        }

        if (query.category) {
            filter.category = query.category;
        }

        if (query.isActive !== undefined) {
            filter.isActive = query.isActive;
        }

        if (query.startDate || query.endDate) {
            filter.date = {};
            if (query.startDate) {
                filter.date.$gte = query.startDate;
            }
            if (query.endDate) {
                filter.date.$lte = query.endDate;
            }
        }

        const sortOptions: any = {};
        if (query.sortBy) {
            sortOptions[query.sortBy] = query.sortOrder === 'desc' ? -1 : 1;
        } else {
            sortOptions.createdAt = -1;
        }

        const events = await Event.find(filter).sort(sortOptions);
        return events;
    }

    async getEventById(id: string): Promise<IEvent> {
        const event = await Event.findById(id);
        if (!event) {
            throw new ApiError(404, 'Event not found');
        }
        return event;
    }

    async updateEvent(id: string, updateData: Partial<IEvent>): Promise<IEvent> {
        const event = await Event.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true
        });
        if (!event) {
            throw new ApiError(404, 'Event not found');
        }
        return event;
    }

    async deleteEvent(id: string): Promise<IEvent> {
        const event = await Event.findByIdAndDelete(id);
        if (!event) {
            throw new ApiError(404, 'Event not found');
        }
        return event;
    }
}

export default new EventService();
