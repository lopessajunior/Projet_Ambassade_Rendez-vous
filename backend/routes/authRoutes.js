import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDB } from '../config/db.js';

const router = express.Router();

// REGISTO DE USUÁRIO
router.post('/register', async (req, res) => {
    try {
        const db = getDB();
        const { name, email, password, role } = req.body;

        const userExists = await db.collection('users').findOne({ email });
        if (userExists) return res.status(400).json({ message: 'Este e-mail já está registado' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = {
            name,
            email,
            password: hashedPassword,
            role: role || 'user',
            createdAt: new Date()
        };

        const result = await db.collection('users').insertOne(newUser);
        const token = jwt.sign({ id: result.insertedId }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(201).json({ success: true, token, user: { id: result.insertedId, name, email, role: newUser.role } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    try {
        const db = getDB();
        const { email, password } = req.body;

        const user = await db.collection('users').findOne({ email });
        if (!user) return res.status(400).json({ message: 'Credenciais inválidas' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Credenciais inválidas' });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({
            success: true,
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
