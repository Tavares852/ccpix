
# Plano de Autenticação e Segurança

## Autenticação

Será utilizado um sistema de autenticação baseado em tokens JWT (JSON Web Tokens). 

- **Registro:** Ao registrar, o usuário fornecerá email, nome de usuário e senha. A senha será hasheada e armazenada no banco de dados. Um token JWT será gerado e retornado ao cliente.
- **Login:** Ao fazer login, o usuário fornecerá email e senha. A senha fornecida será comparada com o hash armazenado. Se corresponder, um novo token JWT será gerado e retornado.
- **Proteção de Rotas:** As rotas que exigem autenticação verificarão a presença e validade do token JWT no cabeçalho `Authorization` (Bearer Token).

## Autorização

Inicialmente, a autorização será baseada em papéis simples (e.g., `user`, `admin`, `affiliate`). O papel do usuário será incluído no token JWT. Rotas específicas verificarão o papel do usuário antes de permitir o acesso.

## Segurança

- **Hashing de Senhas:** Utilizar uma função de hash segura (e.g., bcrypt) para armazenar senhas.
- **Validação de Entrada:** Todas as entradas do usuário serão validadas para prevenir ataques como injeção de SQL e XSS.
- **HTTPS:** A comunicação entre frontend e backend será via HTTPS para garantir a criptografia dos dados.
- **Rate Limiting:** Implementar rate limiting para proteger contra ataques de força bruta e abuso de API.
- **CORS:** Configurar CORS (Cross-Origin Resource Sharing) adequadamente para permitir apenas origens confiáveis.
- **Variáveis de Ambiente:** Informações sensíveis (chaves secretas, credenciais de banco de dados) serão armazenadas em variáveis de ambiente.


