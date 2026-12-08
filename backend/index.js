import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(cors({
    origin: true,
    credentials: true,
}));
app.use(express.json());

// Health Check
app.get('/api/health', async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.json({ status: 'ok', database: 'connected'});
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message});
    }
});

// READ all entries
app.get('/api/entries', async (req, res) => {
    const entries = await prisma.entry.findMany({
        orderBy: { createdAt: 'desc'},
});
    res.json(entries);
});

// CREATE a new entry
app.post('/api/entries', async (req, res) => {
    const { title, category, notes } = req.body;
    const entry = await prisma.entry.create({
        data: { title, category, notes },
    });
    res.status(201).json(entry);
});

// UPDATE an entry
app.put('/api/entries/:id', async (req, res) => {
    const { id } = req.params;
    await prisma.entry.delete({
        where: { id: Number(id) },
    });
    res.status(204).send();
})

// DELETE an entry
app.delete('/api/entries/:id', async (req, res) => {
    const { id } = req.params;
    await prisma.entry.delete({
        where: { id: Number(id) },
    });
    res.status(204).send();
})

app.listen(5000, '0.0.0.0', () => {
    console.log('WindDown backend running on port 5000.')
})
