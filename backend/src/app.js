import express from 'express';

const app = express();

app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'BreakLens API is running',
  });
});

export default app;
