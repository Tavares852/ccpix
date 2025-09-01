
# Especificação da API do Backend

Com base na análise do site original (ccpix.cc), as seguintes APIs serão necessárias para replicar as funcionalidades:

## Autenticação e Usuários

- `POST /api/auth/register`: Registro de novos usuários.
  - **Request Body:** `username`, `email`, `password`
  - **Response:** `token`, `user_id`
- `POST /api/auth/login`: Login de usuários existentes.
  - **Request Body:** `email`, `password`
  - **Response:** `token`, `user_id`
- `GET /api/users/me`: Obter informações do usuário logado.
  - **Headers:** `Authorization: Bearer <token>`
  - **Response:** `user_data`

## Cartões e Produtos

- `GET /api/cards`: Listar todos os cartões disponíveis.
  - **Query Params:** `type` (básico, full, consultável), `brand` (bandeira)
  - **Response:** `list_of_cards`
- `GET /api/cards/:id`: Obter detalhes de um cartão específico.
  - **Response:** `card_details`
- `POST /api/cards/purchase`: Comprar um cartão.
  - **Request Body:** `card_id`, `payment_method`
  - **Response:** `transaction_status`

## Consultas

- `POST /api/consultations/bin`: Consultar BIN de cartão.
  - **Request Body:** `bin_number`
  - **Response:** `bin_details`
- `POST /api/consultations/balance`: Consultar saldo e limite de cartão.
  - **Request Body:** `card_number`
  - **Response:** `balance_details`

## Programa de Afiliados

- `GET /api/affiliates/dashboard`: Obter dados do dashboard de afiliados.
  - **Headers:** `Authorization: Bearer <token>`
  - **Response:** `affiliate_dashboard_data`
- `POST /api/affiliates/withdraw`: Solicitar saque de comissões.
  - **Request Body:** `amount`, `pix_key`
  - **Response:** `withdrawal_status`

## Pagamentos e Saldo

- `POST /api/payments/add_balance`: Adicionar saldo à conta via PIX.
  - **Request Body:** `amount`
  - **Response:** `pix_qr_code`, `payment_id`
- `GET /api/payments/status/:payment_id`: Verificar status do pagamento.
  - **Response:** `payment_status`

## Outros

- `GET /api/statistics`: Obter estatísticas gerais do site (cartões, aprovação, usuários, etc.).
  - **Response:** `site_statistics`
- `GET /api/testimonials`: Obter depoimentos de clientes.
  - **Response:** `list_of_testimonials`


