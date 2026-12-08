import express from 'express';
import { PrismaClient } from '@prisma/client';


const router = express.Router();
const prisma = new PrismaClient();


router.get('/listar-usuarios', async (req, res) => {

    try {

        const users = await prisma.user.findMany()

        res.status(200).json({ message: "usuarios listados para vc", users })

    } catch (erro) {
        console.log(erro)
        res.status(500).json({ message: "Falha no servidor,foi mal" })

    }

});
// 1. Buscar dados do perfil e finanças do usuário logado
router.get('/perfil', async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.userId },
            select: {
                id: true,
                name: true,
                email: true,
                monthlyIncome: true,
                streamingCost: true,
                rentCost: true,
                marketCost: true,
                saveCash: true,
            },
        });

        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }
        return res.status(200).json(user);
    } catch (erro) {
        console.log(erro);
        return res.status(500).json({ message: 'Erro ao buscar perfil do usuário' });
    }
});

// 2. Atualizar apenas os dados financeiros (sem mexer em name, email ou password)
router.patch('/perfil', async (req, res) => {
    try {
        const { monthlyIncome, streamingCost, rentCost, marketCost, saveCash } = req.body;

        // Garante que qualquer valor enviado vire Float válido (ou 0 se vier vazio/nulo)
        const toFloat = (val) => {
            const num = Number(val);
            return isNaN(num) ? 0 : num;
        };

        const updatedUser = await prisma.user.update({
            where: { id: req.userId },
            data: {
                monthlyIncome: toFloat(monthlyIncome),
                streamingCost: toFloat(streamingCost),
                rentCost: toFloat(rentCost),
                marketCost: toFloat(marketCost),
                saveCash: toFloat(saveCash),
            },
            select: {
                id: true,
                name: true,
                email: true,
                monthlyIncome: true,
                streamingCost: true,
                rentCost: true,
                marketCost: true,
                saveCash: true,
            },
        });

        return res.status(200).json({
            message: 'Finanças atualizadas com sucesso!',
            user: updatedUser,
        });
    } catch (erro) {
        console.log(erro);
        return res.status(500).json({ message: 'Erro ao atualizar finanças' });
    }
});











export default router;