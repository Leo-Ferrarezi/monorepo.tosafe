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
        const user = req.body
        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(user.password, salt)


        const userDB = await prisma.user.create({
            data: {
                email: user.email,
                name: user.name,
                password: hashPassword,


            },
        })

        res.status(201).json(userDB)




    } catch (erro) {
        res.status(500).json({ message: 'Servidor não respondeu a tempo, tente novamente' })
    }


})

// ROTA DE LOGIN E JWT 

router.post('/login', async (req, res) => {

    try {

        const userInfo = req.body
        // BATE NO BANCO PRA PEGAR O EMAIL 
        const user = await prisma.user.findUnique({ where: { email: userInfo.email } })


        // SE N EXISTIR RETORNA ERRO
        if (!user) {
            return res.status(404).json({ message: 'Usuario não encontrado, sorry' })
        }

        // PEGA O BYCRPT E COMMPARA A SENHHA DO USUARIO DO BODY C A DO BANCO DE DADOS JA ENCRIPTOGRAFADA
        const isMatch = await bcrypt.compare(userInfo.password, user.password)

        if (!isMatch) {
            return res.status(400).json({ message: "senha errada, se atente" })
        }

        // GERAR O TOKEN JWT PRA PERSISTIR LOGIN

        const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '20d' })



        res.status(200).json(token)

    } catch (erro) {
        res.status(500).json({ message: 'Servidor não respondeu a tempo, tente novamente' })


    }



})

export default router


// mongodb+srv://leoferrarezi:<db_password>@projetos-pessoais-leo.xbulwer.mongodb.net/

