import express from 'express';
import handler from './api/perfil.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api/perfil', (req, res) => handler(req, res));

app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
