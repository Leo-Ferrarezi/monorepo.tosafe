import express from 'express'
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


const router = express.Router();
const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET

// // ROTA DE CADASTRO
router.post('/cadastro', async (req, res) => {
    try {
        const { email, name, nome, password, senha } = req.body;

        const userName = name || nome;
        const userPassword = password || senha;

        if (!email || !userName || !userPassword) {
            return res.status(400).json({ message: 'Preencha nome, e-mail e senha.' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(userPassword, salt);

        const userDB = await prisma.user.create({
            data: {
                email: email.trim().toLowerCase(),
                name: userName.trim(),
                password: hashPassword,
            },
            select: {
                id: true,
                email: true,
                name: true,
                createdAt: true,
            },
        });

        return res.status(201).json(userDB);
    } catch (erro) {
        if (erro.code === 'P2002') {
            return res.status(409).json({ message: 'Este e-mail já está cadastrado.' });
        }

        console.error('Erro no cadastro:', erro);
        return res.status(500).json({ message: 'Erro interno ao cadastrar usuário.' });
    }
});
// ROTA DE LOGIN E JWT 
router.post('/login', async (req, res) => {
    try {
        const { email, password, senha } = req.body;
        const userPassword = password || senha;

        if (!email || !userPassword) {
            return res.status(400).json({ message: 'Informe e-mail e senha.' });
        }

        // BATE NO BANCO PRA PEGAR O EMAIL (normalizado igual ao cadastro)
        const user = await prisma.user.findUnique({
            where: { email: email.trim().toLowerCase() }
        });

        if (!user) {
            return res.status(404).json({ message: 'Usuario não encontrado, sorry' });
        }

        const isMatch = await bcrypt.compare(userPassword, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: 'senha errada, se atente' });
        }

        const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '20d' });

        return res.status(200).json(token);
    } catch (erro) {
        console.error('Erro no login:', erro);
        return res.status(500).json({ message: 'Servidor não respondeu a tempo, tente novamente' });
    }
});

export default router



