import cors from 'cors';
import express from 'express';
import ApiRouter from './routes';
import { errorHandler } from './middlewares/error-handler';
import { setupSwagger } from './swagger';

const app = express();
const apiPrefix = process.env.API_PREFIX || '/api';

app.use(cors());
app.use(express.json());

if (process.env.SWAGGER_ENABLED !== 'false') {
  setupSwagger(app);
}

app.use(apiPrefix, ApiRouter);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Rota não encontrada',
    path: req.path,
    method: req.method,
  });
});

app.use(errorHandler);

export default app;
