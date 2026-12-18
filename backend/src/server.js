import 'dotenv/config';
import app from './app.js';

const rawPort = process.env.PORT ?? '5000';
const port = Number(rawPort);

if (!/^\d+$/.test(rawPort) || port < 1 || port > 65535) {
  console.error('PORT must be an integer from 1 to 65535.');
  process.exitCode = 1;
} else {
  app.listen(port, (error) => {
    if (error) {
      console.error('Failed to start BreakLens API:', error.code);
      process.exitCode = 1;
      return;
    }
    console.log(`BreakLens API listening on port ${port}`);
  });
}
