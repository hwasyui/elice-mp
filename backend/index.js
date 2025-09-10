import express from 'express';
import dotenv from 'dotenv';
import authMiddleware from './middleware/auth.js';
import authRoutes from './routes/auth.js';
import dashboardRoutes from './routes/dashboard.js';
import libraryRoutes from './routes/library.js';
import recommendationsRoutes from './routes/recommendations.js';
import resourcesRoutes from './routes/resources.js';
import cors from 'cors';
import helmet from 'helmet';
import connectDB from './config/db.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './utils/swagger.js';
import errorHandler from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

connectDB();

app.use('/api/auth', authRoutes);

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(authMiddleware);

app.use('/api/dashboard', dashboardRoutes);
app.use('/api/library', libraryRoutes);
app.use('/api/recommendations', recommendationsRoutes);
app.use('/api/resources', resourcesRoutes);

app.get('/health', (req, res) => res.json({ ok: true, time: new Date() }));

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`LearnSphere backend running on port ${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/api/docs`);
});
