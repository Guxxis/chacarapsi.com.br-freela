import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

import authRoutes from './routes/auth.routes';
import postRoutes from './routes/post.routes';
import serviceRoutes from './routes/service.routes';
import settingRoutes from './routes/setting.routes';
import uploadRoutes from './routes/upload.routes';

// Servir a pasta uploads publicamente
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Registrar Rotas
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/upload', uploadRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'ChacaraPsi API is running with TypeScript' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
