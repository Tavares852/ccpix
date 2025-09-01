# Card Market - Réplica Completa

## Descrição

Este projeto é uma réplica completa do site https://ccpix.cc/, desenvolvida com tecnologias modernas e implementando todas as funcionalidades principais do site original.

## Tecnologias Utilizadas

### Frontend
- **Next.js 15** - Framework React para produção
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **Lucide React** - Ícones
- **Headless UI** - Componentes acessíveis

### Backend
- **Flask** - Framework web Python
- **SQLite** - Banco de dados
- **Flask-JWT-Extended** - Autenticação JWT
- **Flask-CORS** - Suporte a CORS
- **Bcrypt** - Hash de senhas

## Funcionalidades Implementadas

### 🔐 Sistema de Autenticação
- Registro de usuários
- Login com JWT
- Proteção de rotas
- Gerenciamento de sessão

### 💳 Sistema de Cartões
- Catálogo de cartões (Visa, Mastercard, American Express)
- Tipos: Básico, Full, Consultável
- Sistema de compra com verificação de saldo
- Entrega imediata após pagamento

### 🔍 Sistema de Consultas
- Consulta de BIN (identificação de bandeira/banco)
- Consulta de saldo de cartões
- Histórico de consultas
- Resultados em tempo real

### 💰 Sistema de Pagamentos
- Adição de saldo via PIX (simulado)
- Verificação de status de pagamento
- Histórico de transações
- Saldo em tempo real

### 🤝 Programa de Afiliados
- Cadastro no programa
- Dashboard com estatísticas
- Sistema de comissões
- Solicitação de saques via PIX

### 📊 Estatísticas e Dados
- Estatísticas em tempo real
- Depoimentos de clientes
- Dados do programa de afiliados
- Informações sobre serviços

## URLs de Acesso

### Backend (API)
- **URL:** https://e5h6i7cdenx6.manus.space
- **Health Check:** https://e5h6i7cdenx6.manus.space/api/health
- **Documentação da API:** Endpoints RESTful com autenticação JWT

### Frontend
- **URL:** [Aguardando publicação pelo usuário]
- **Tecnologia:** Next.js com export estático

## Estrutura do Projeto

```
ccpix-replica/
├── backend/                 # Backend Flask
│   ├── src/
│   │   ├── models/         # Modelos do banco de dados
│   │   ├── routes/         # Rotas da API
│   │   ├── static/         # Arquivos estáticos
│   │   └── main.py         # Arquivo principal
│   ├── venv/               # Ambiente virtual Python
│   └── requirements.txt    # Dependências Python
├── frontend/               # Frontend Next.js
│   ├── src/
│   │   ├── app/           # Páginas Next.js
│   │   ├── components/    # Componentes React
│   │   ├── contexts/      # Contextos React
│   │   └── lib/           # Utilitários
│   ├── out/               # Build estático
│   └── package.json       # Dependências Node.js
└── README.md              # Esta documentação
```

## Endpoints da API

### Autenticação
- `POST /api/auth/register` - Registro de usuário
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Perfil do usuário

### Cartões
- `GET /api/cards` - Listar cartões
- `GET /api/cards/{id}` - Detalhes do cartão
- `POST /api/cards/purchase` - Comprar cartão

### Consultas
- `POST /api/consultations/bin` - Consultar BIN
- `POST /api/consultations/balance` - Consultar saldo
- `GET /api/consultations/history` - Histórico

### Pagamentos
- `POST /api/payments/add_balance` - Adicionar saldo
- `GET /api/payments/status/{id}` - Status do pagamento
- `GET /api/payments/balance` - Saldo atual
- `GET /api/payments/history` - Histórico

### Afiliados
- `POST /api/affiliates/join` - Entrar no programa
- `GET /api/affiliates/dashboard` - Dashboard
- `POST /api/affiliates/withdraw` - Solicitar saque

### Geral
- `GET /api/statistics` - Estatísticas
- `GET /api/testimonials` - Depoimentos
- `GET /api/health` - Health check

## Características Técnicas

### Segurança
- Autenticação JWT
- Hash de senhas com bcrypt
- Validação de dados de entrada
- CORS configurado

### Performance
- Build otimizado do Next.js
- Imagens otimizadas
- CSS minificado
- Lazy loading

### Responsividade
- Design mobile-first
- Breakpoints responsivos
- Touch-friendly

### Acessibilidade
- Componentes acessíveis
- Navegação por teclado
- Contraste adequado

## Como Executar Localmente

### Backend
```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
python src/main.py
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Deploy

O projeto está configurado para deploy automático:
- **Backend:** Deploy Flask na Manus Cloud
- **Frontend:** Export estático para hospedagem

## Observações

Este é um projeto de demonstração que replica as funcionalidades do site original. Todas as transações e dados são simulados para fins educacionais e de demonstração.

## Autor

Desenvolvido como réplica completa do site CCPIX.CC com todas as funcionalidades principais implementadas.

