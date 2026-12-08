import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

router.get('/listar-usuarios', async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.status(200).json({ message: "usuarios listados para vc", users });
    } catch (erro) {
        console.log(erro);
        res.status(500).json({ message: "Falha no servidor,foi mal" });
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

// 3. Consultor IA TôSafe com contexto financeiro do usuário logado
router.post('/consultor', async (req, res) => {
    try {
        const { messages } = req.body;

        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({ message: 'Envie o histórico de mensagens.' });
        }

        const user = await prisma.user.findUnique({
            where: { id: req.userId },
            select: {
                name: true,
                monthlyIncome: true,
                streamingCost: true,
                rentCost: true,
                marketCost: true,
                saveCash: true,
            },
        });

        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado.' });
        }

        const renda = user.monthlyIncome || 0;
        const streaming = user.streamingCost || 0;
        const aluguel = user.rentCost || 0;
        const mercado = user.marketCost || 0;
        const guardar = user.saveCash || 0;
        const saldoLivre = renda - (streaming + aluguel + mercado + guardar);

        const systemPrompt = `
Você é o Consultor IA TôSafe, um assistente financeiro pessoal amigável, direto e prático, falando em português do Brasil.
Dados financeiros atuais de ${user.name}:
- Renda mensal total: R$ ${renda.toFixed(2)}
- Gasto com streaming: R$ ${streaming.toFixed(2)}
- Aluguel/Moradia: R$ ${aluguel.toFixed(2)}
- Gasto com mercado: R$ ${mercado.toFixed(2)}
- Meta para guardar por mês: R$ ${guardar.toFixed(2)}
- Saldo livre calculado para gastar: R$ ${saldoLivre.toFixed(2)}

Regras:
1. Use esses números reais nas suas respostas sem pedir o que já está informado acima.
2. Se for a primeira mensagem da conversa, cumprimente ${user.name} pelo nome, comente brevemente como está o saldo livre dele (R$ ${saldoLivre.toFixed(2)}) e faça 1 ou 2 perguntas curtas para entender a realidade dele (ex.: onde mora ou qual seu maior objetivo financeiro agora).
3. Seja objetivo, use parágrafos curtos e linguagem acessível para celular.
        `.trim();

        const contents = messages.map((msg) => ({
            role: msg.role === 'model' ? 'model' : 'user',
            parts: [{ text: msg.text }],
        }));

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    systemInstruction: {
                        parts: [{ text: systemPrompt }],
                    },
                    contents,
                    generationConfig: {
                        maxOutputTokens: 4096,
                        temperature: 0.7,
                    },
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error('Erro Gemini API:', data);
            return res.status(502).json({
                message: data?.error?.message || 'Falha ao consultar a IA.',
            });
        }

        const candidate = data?.candidates?.[0];
        console.log('Gemini finishReason:', candidate?.finishReason);

        const reply =
            candidate?.content?.parts
                ?.filter((part) => !part.thought && part.text)
                .map((part) => part.text)
                .join('') ||
            'Não consegui gerar uma resposta agora. Tente novamente.';

        return res.status(200).json({ reply });
    } catch (erro) {
        console.error('Erro no consultor IA:', erro);
        return res.status(500).json({ message: 'Erro interno no servidor.' });
    }
});

export default router;