
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import path from 'path';                     
import { fileURLToPath } from 'url';         

dotenv.config();
connectDB();

const app = express();          

app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);
app.use('/images', express.static(path.join(__dirname, '../frontend/public/images')));

app.use('/api/products', productRoutes);
app.use('/api/cart',     cartRoutes);

app.get('/', (req, res) => res.send('Vibe Commerce API Running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));