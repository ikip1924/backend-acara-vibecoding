import express, { Request, Response } from 'express';
import apiRouter from './routes/api'; // Import the API router

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api', apiRouter); // Use the API router for /api routes

app.get('/', (req: Request, res: Response) => {
  res.send('Backend Acara API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
