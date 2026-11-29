import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import transactionRoutes from './routes/transactions.routes.js'

dotenv.config();

const app = express();
app.use(cors({
  origin: 'http://localhost:5173'
}));
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api/transactions', transactionRoutes)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});