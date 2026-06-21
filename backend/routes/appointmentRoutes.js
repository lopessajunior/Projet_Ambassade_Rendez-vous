import express from 'express';
import { ObjectId } from 'mongodb';
import { getDB } from '../config/db.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

// 1. CRIAR AGENDAMENTO (Página do Usuário - Requer Login)
router.post('/create', protect, async (req, res) => {
    try {
        const db = getDB();
        const { serviceType, date, time } = req.body;

        const protocolNumber = 'EMB' + Math.floor(100000 + Math.random() * 900000);

        const newAppointment = {
            userId: req.user._id,
            serviceType,
            date,
            time,
            status: 'Pendente',
            protocolNumber,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const result = await db.collection('appointments').insertOne(newAppointment);
        res.status(201).json({ success: true, data: { _id: result.insertedId, ...newAppointment } });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 2. ACOMPANHAR VIA PROTOCOLO (Página de Acompanhamento - PÚBLICA)
router.get('/track/:protocol', async (req, res) => {
    try {
        const db = getDB();
        const appointment = await db.collection('appointments').aggregate([
            { $match: { protocolNumber: req.params.protocol } },
            { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'userDetails' } },
            { $unwind: { path: '$userDetails', preserveNullAndEmptyArrays: true } },
            { $project: { 'userDetails.password': 0 } }
        ]).next();

        if (!appointment) return res.status(404).json({ success: false, message: 'Agendamento não encontrado' });
        res.json({ success: true, data: appointment });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 3. LISTAR TODOS OS AGENDAMENTOS (Página do Admin - Apenas Admin)
router.get('/admin/all', protect, adminOnly, async (req, res) => {
    try {
        const db = getDB();
        const appointments = await db.collection('appointments').aggregate([
            { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'userDetails' } },
            { $unwind: { path: '$userDetails', preserveNullAndEmptyArrays: true } },
            { $project: { 'userDetails.password': 0 } },
            { $sort: { date: 1, time: 1 } }
        ]).toArray();

        res.json({ success: true, data: appointments });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 4. ATUALIZAR ESTADO (Página do Admin - Apenas Admin)
router.put('/admin/update/:id', protect, adminOnly, async (req, res) => {
    try {
        const db = getDB();
        const { status } = req.body;

        const result = await db.collection('appointments').findOneAndUpdate(
            { _id: new ObjectId(req.params.id) },
            { $set: { status, updatedAt: new Date() } },
            { returnDocument: 'after' }
        );

        if (!result) return res.status(404).json({ success: false, message: 'Agendamento não encontrado' });
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
