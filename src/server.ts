import { Application } from './app';

const PORT = process.env.PORT || 3001;

const app = new Application();
app.start(Number(PORT));

process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received. Shutting down gracefully...');
  process.exit(0);
});

export default app.getApp();