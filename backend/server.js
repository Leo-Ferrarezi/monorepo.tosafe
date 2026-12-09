// aq importando o express pra minha rota inicial , porem mexo no package json pra especificar esse import dessa forma
// SERVER ´E O PONTO INICIAL DA APLICAÇAO
import express from 'express'; // colocando o express numa variavel
import publicRoutes from './routes/public.js';
import privateRoutes from './routes/private.js'
import auth from './middlewares/auth.js';

// importando a rota especifica pra ca


const app = express();
app.use(express.json()) // avisando pro server q usarei json


// CRIANDO CAMINHO PARA ROTAS
app.use('/usuarios', publicRoutes)
app.use('/usuarios', auth, privateRoutes)



/* TELA DE cadastro , login e listar usuarios

rotas publicas 

cadastro e outra  login 

ROTAS PRIVADAS
 
listar usuarios


*/


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`servidor rodando leo ferra 😁 😁 😁 na porta ${PORT}`));

