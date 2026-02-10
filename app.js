import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import loggerMiddleware from './middleware/logger.middleware.js';
import complaintRoutes from './routes/complaint.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(loggerMiddleware);


app.use(express.static(path.join(__dirname, 'public')));


app.use('/api/complaints', complaintRoutes);


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

export default app;