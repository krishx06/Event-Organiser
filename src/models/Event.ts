import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
    title: string;
    description: string;
    date: Date;
    location: string;
    category: string;
    organizer: string;
    capacity: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const EventSchema: Schema = new Schema(
    {
        title: {
            type: String,
            required: [true, 'Event title is required'],
            trim: true,
            minlength: [3, 'Title must be at least 3 characters'],
            maxlength: [100, 'Title cannot exceed 100 characters']
        },
        description: {
            type: String,
            required: [true, 'Event description is required'],
            trim: true,
            minlength: [10, 'Description must be at least 10 characters'],
            maxlength: [1000, 'Description cannot exceed 1000 characters']
        },
        date: {
            type: Date,
            required: [true, 'Event date is required']
        },
        location: {
            type: String,
            required: [true, 'Event location is required'],
            trim: true
        },
        category: {
            type: String,
            required: [true, 'Event category is required'],
            enum: ['conference', 'workshop', 'seminar', 'meetup', 'webinar', 'party', 'other']
        },
        organizer: {
            type: String,
            required: [true, 'Organizer name is required'],
            trim: true
        },
        capacity: {
            type: Number,
            required: [true, 'Event capacity is required'],
            min: [1, 'Capacity must be at least 1']
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Event = mongoose.model<IEvent>('Event', EventSchema);
export default Event;
