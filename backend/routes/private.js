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






})







export default router;