import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import eventRoutes from './routes/eventRoutes';
import errorHandler from './utils/errorHandler';
import ApiError from './utils/ApiError';

const app: Application = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to Event Organiser API',
        endpoints: {
            health: 'GET /health',
            events: {
                list: 'GET /api/events',
                create: 'POST /api/events',
                get: 'GET /api/events/:id',
                update: 'PUT /api/events/:id',
                delete: 'DELETE /api/events/:id'
            }
        }
    });
});

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: 'Event Organiser API is running',
        timestamp: new Date().toISOString()
    });
});

app.use('/api/events', eventRoutes);

app.use((req: Request, res: Response, next) => {
    next(new ApiError(404, `Route ${req.originalUrl} not found`));
});

app.use(errorHandler);

export default app;
