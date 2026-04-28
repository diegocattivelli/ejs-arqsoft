// src/index.ts
import express, { type Request, type Response } from 'express';
import type { Asset } from './models/asset.interface.js';

const app = express();
app.use(express.json()); // Middleware para parsear JSON 

// Array en memoria para almacenar los activos temporalmente 
let assets: Asset[] = [];

// [READ] Obtener todos los activos - Método GET
app.get('/assets', (req: Request, res: Response) => {
    res.json(assets);
});

// [CREATE] Crear un nuevo activo - Método POST 
app.post('/assets', (req: Request, res: Response) => {
    const newAsset: Asset = req.body;
    // En una API real validaríamos que el body cumpla con la interfaz Asset
    assets.push(newAsset);
    res.status(201).json({ message: 'Activo creado con éxito', asset: newAsset });
});

// [UPDATE] Actualizar un activo existente - Método PUT 
app.put('/assets/:symbol', (req: Request, res: Response) => {
    const { symbol } = req.params;
    const index = assets.findIndex(a => (typeof a.symbol === 'string' ? a.symbol.toUpperCase() : a.symbol.join('').toUpperCase()) === symbol.toUpperCase());

    if (index !== -1) {
        // Combinamos los datos actuales con los nuevos del body
        assets[index] = { ...assets[index], ...req.body };
        res.json({ message: 'Activo actualizado', asset: assets[index] });
    } else {
        res.status(404).json({ message: 'Activo no encontrado' });
    }
});

// El puerto se definirá más adelante con variables de entorno [cite: 22]
const PORT = 3000; 

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});