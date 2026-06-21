import jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';
import { getDB } from '../config/db.js';

// Verifica se o usuário está logado e valida o token JWT
export const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            const db = getDB();
            const user = await db.collection('users').findOne(
                { _id: new ObjectId(decoded.id) },
                { projection: { password: 0 } }
            );

            if (!user) {
                return res.status(401).json({ success: false, message: 'Usuário não encontrado no sistema' });
            }

            req.user = user;
            return next();

        } catch (error) {
            console.error('Erro na validação do token JWT:', error.message);
            return res.status(401).json({ success: false, message: 'Token inválido, expirado ou corrompido' });
        }
    }

    if (!token) {
        return res.status(401).json({ success: false, message: 'Acesso negado. Nenhum token foi fornecido' });
    }
};

// Verifica se o usuário autenticado possui o cargo de Administrador
export const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ success: false, message: 'Acesso negado. Esta área é restrita a administradores' });
    }
};
