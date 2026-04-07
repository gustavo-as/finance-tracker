# Finance Tracker

Sistema de análise de gastos pessoais com suporte a lançamentos manuais e sincronização com contas bancárias (Bélgica / Europa, Brasil e contas digitais globais).

> Projeto de estudo — Node.js · Express · PostgreSQL · Prisma · JWT

---

## Funcionalidades

- **Plano Free** — lançamentos manuais de entradas e saídas
- **Plano Pago** — sincronização automática com contas bancárias via Open Banking
- Suporte a múltiplas regiões: Europa (PSD2), Brasil (Open Finance) e contas digitais (Wise, Revolut)
- Autenticação com JWT
- Controle de acesso por plano (free vs pago)
- Análise de gastos com IA _(roadmap)_
- Modelo de ML próprio para categorização _(roadmap)_

---

## Stack

| Camada | Tecnologia |
|---|---|
| Runtime | Node.js |
| Framework | Express |
| Banco de dados | PostgreSQL |
| ORM | Prisma |
| Autenticação | JWT + bcryptjs |
| Validação | Zod |
| Integração bancária EU | GoCardless Bank Account Data (PSD2) |
| Integração bancária BR | Pluggy + Open Finance |
| Contas digitais | Wise API · Revolut API |

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) v18+
- [PostgreSQL](https://www.postgresql.org/) v14+
- Conta no [GoCardless](https://gocardless.com/bank-account-data/) (gratuita para desenvolvimento)

---

## Instalação

```bash
# 1. Clonar o repositório
git clone https://github.com/seu-usuario/finance-tracker.git
cd finance-tracker

# 2. Instalar dependências
npm install

# 3. Configurar variáveis de ambiente
cp .env.example .env
# edite o .env com suas credenciais

# 4. Criar as tabelas no banco
npx prisma migrate dev

# 5. Iniciar o servidor em modo desenvolvimento
npm run dev
```

---

## Variáveis de ambiente

Crie um arquivo `.env` na raiz com base no `.env.example`:

```env
PORT=3000
NODE_ENV=development

DATABASE_URL="postgresql://usuario:senha@localhost:5432/finance_tracker"

JWT_SECRET="sua_chave_secreta_longa_aqui"
JWT_EXPIRES_IN="7d"

# GoCardless (Open Banking EU)
GOCARDLESS_SECRET_ID=""
GOCARDLESS_SECRET_KEY=""

# Pluggy (Open Finance BR) — fase futura
PLUGGY_CLIENT_ID=""
PLUGGY_CLIENT_SECRET=""
```

---

## Estrutura do projeto

```
src/
├── modules/
│   ├── auth/           # cadastro e login
│   ├── users/          # perfil do usuário
│   ├── accounts/       # contas bancárias
│   └── transactions/   # movimentos financeiros
├── middlewares/
│   ├── auth.middleware.js   # verifica JWT
│   └── plan.middleware.js   # verifica plano free/pago
├── config/
│   └── database.js          # instância do Prisma Client
└── app.js                   # entry point do Express

prisma/
└── schema.prisma            # modelos do banco de dados
```

---

## Endpoints principais

```
POST   /auth/register        Criar conta
POST   /auth/login           Login → retorna JWT

GET    /users/me             Perfil do utilizador autenticado

POST   /accounts             Adicionar conta (manual ou sincronizada)
GET    /accounts             Listar contas do utilizador

POST   /transactions         Criar lançamento manual
GET    /transactions         Listar transações
PUT    /transactions/:id     Editar lançamento
DELETE /transactions/:id     Remover lançamento

GET    /dashboard            Resumo e análises (plano pago)
```

---

## Roadmap

- [x] Schema do banco de dados (User, Account, Transaction)
- [ ] Auth — cadastro e login com JWT
- [ ] CRUD de contas e transações
- [ ] Controle de acesso por plano
- [ ] Integração GoCardless — bancos EU (Bélgica: ING, KBC, Belfius, BNP)
- [ ] Integração Wise API e Revolut API
- [ ] Integração Pluggy — Open Finance Brasil
- [ ] Análise de gastos com IA (Claude / OpenAI)
- [ ] Modelo de ML próprio para categorização automática

---

## Bancos suportados (planejado)

| Região | Bancos |
|---|---|
| Bélgica / EU | ING · KBC · Belfius · BNP Paribas Fortis · Crelan · Argenta |
| Europa (geral) | Deutsche Bank · Santander · ING NL · ABN Amro · Crédit Agricole |
| Brasil | Nubank · Inter · C6 · Itaú · Bradesco · Sicredi · PicPay |
| Digital / Global | Wise · Revolut · N26 · Monzo · Bunq |

---

## Licença

MIT