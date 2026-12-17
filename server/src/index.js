import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan'

import errorHandler from '#middleware/errorHandler.js'
import transactionRoutes from '#routes/transactions.routes.js'
import categoriesRoutes from '#routes/categories.routes.js'
import subjectsRoutes from '#routes/subjects.routes.js'

dotenv.config();


const app = express();
app.use(cors({
  origin: 'http://localhost:5173'
}));
app.use(express.json());
app.use(morgan('dev'))

const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Routes
app.use('/api/transactions', transactionRoutes)
app.use('/api/categories', categoriesRoutes)
app.use('/api/subjects', subjectsRoutes)

// Error handling
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});