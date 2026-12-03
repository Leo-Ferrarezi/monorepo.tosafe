# TôSafe — Gestão Financeira Pessoal com Inteligência Artificial

Repositório referente ao **Trabalho de Conclusão de Curso (TCC)** em Ciência da Computação. O **TôSafe** é um aplicativo mobile de educação e gestão financeira pessoal, projetado com linguagem acessível e integração de Inteligência Artificial para auxiliar pessoas de baixa renda na organização do orçamento, no controle de gastos essenciais e na tomada de decisões financeiras mais conscientes.

> ⚠️ **Status do Projeto:** Em desenvolvimento ativo. As imagens anexadas neste repositório representam protótipos e esboços iniciais de interface , podendo sofrer alterações até a versão final.

---

## Tecnologias Utilizadas

### Mobile (`mobile/`)
* **React Native** (Expo)
* **JavaScript** (ES6+)
* **Axios** & **AsyncStorage**

### Back-end (`backend/`)
* **Node.js** & **Express**
* **JavaScript** (ES Modules)
* **Prisma ORM** & **MongoDB Atlas**
* **JWT (JSON Web Token)** & **bcrypt** (Autenticação e segurança)
* **Integrações de IA:** Groq Cloud / Google AI Studio / DeepSeek

---

## Estrutura do Repositório

monorepo.tosafe/
 backend - API REST, regras de negócio, autenticação JWT e integração com IA
└── mobile/     # Aplicativo React Native (Android)


# PASSOS PARA EXECUTAR. LOCALMENTE
# BACK
cd backend
npm install
npx prisma generate
npm run dev ( CONFIGURE O NODEMON)

# MOBILE
cd mobile
npm install
npx expo start



