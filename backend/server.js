import 'dotenv/config'; // Injeta as variáveis de ambiente antes de tudo
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import authRoutes from './routes/authRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

// Inicializar conexão com o MongoDB
connectDB();

// Endpoints da API
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);

app.get('/', (req, res) => res.send('L\'API de l\'Ambassade avec import/export activé et sans erreurs !'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur en marche à la porte ${PORT}`));
