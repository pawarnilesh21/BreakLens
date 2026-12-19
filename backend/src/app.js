import express from 'express';
import comparisonRoutes from './routes/comparisonRoutes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'BreakLens API is running',
  });
});

// Comparison routes
app.use('/api/checks', comparisonRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Centralized error handler
app.use(errorHandler);

export default app;