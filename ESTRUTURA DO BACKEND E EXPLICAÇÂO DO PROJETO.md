# 📚 Documentação Técnica — Feira Digital: Direto da Terra

## 📖 Visão Geral

O **Feira Digital: Direto da Terra** é uma plataforma web desenvolvida com o objetivo de conectar feirantes e consumidores em um ambiente digital moderno, permitindo a divulgação, gerenciamento e comercialização de produtos de forma simples e acessível.

O sistema foi desenvolvido como projeto acadêmico, aplicando conceitos de desenvolvimento Full Stack, banco de dados, APIs REST, autenticação de usuários e arquitetura cliente-servidor.

---

# 🏗️ Arquitetura do Sistema

O projeto segue uma arquitetura cliente-servidor dividida em duas camadas principais:

## Frontend

Responsável pela interface gráfica e interação com os usuários.

**Tecnologias utilizadas:**

- React.js
- React Router DOM
- Axios
- CSS3

### Principais páginas

- Home
- Login
- Cadastro
- Dashboard
- Produtos
- Detalhes do Produto
- Perfil do Usuário
- Perfil do Vendedor
- Área de Vendas

---

## Backend

Responsável pelo processamento das regras de negócio, autenticação e acesso ao banco de dados.

**Tecnologias utilizadas:**

- Node.js
- Express.js
- SQLite
- JWT (JSON Web Token)
- bcryptjs

---

# 📁 Estrutura do Backend

```text
server/
├── server.js
├── database.js
├── database.db
├── routes_auth.js
├── routes_products.js
├── routes_users.js
├── package.json
└── .env
```

### Descrição dos Arquivos

| Arquivo            | Função                                    |
| ------------------ | ----------------------------------------- |
| server.js          | Inicialização do servidor Express         |
| database.js        | Configuração e conexão com o banco SQLite |
| routes_auth.js     | Rotas de autenticação                     |
| routes_products.js | Rotas relacionadas aos produtos           |
| routes_users.js    | Rotas relacionadas aos usuários           |
| database.db        | Banco de dados SQLite                     |

---

# 🔧 Dependências Principais

| Dependência  | Finalidade                          |
| ------------ | ----------------------------------- |
| Express      | Criação da API REST                 |
| SQLite3      | Persistência dos dados              |
| bcryptjs     | Criptografia de senhas              |
| jsonwebtoken | Autenticação de usuários            |
| cors         | Integração entre frontend e backend |
| body-parser  | Processamento de requisições HTTP   |

---

# 🔐 Sistema de Autenticação

O sistema utiliza autenticação baseada em **JWT (JSON Web Token)**.

### Processo de autenticação

1. O usuário realiza login.
2. O backend valida as credenciais.
3. Um token JWT é gerado.
4. O frontend armazena o token.
5. As requisições protegidas enviam o token no cabeçalho Authorization.

### Segurança

- Senhas armazenadas com hash BCrypt.
- Tokens JWT com validade de 7 dias.
- Rotas críticas protegidas por autenticação.

---

# 🗄️ Modelagem do Banco de Dados

## Tabela: Users

Armazena os dados dos feirantes cadastrados.

| Campo      | Tipo     |
| ---------- | -------- |
| id         | INTEGER  |
| name       | TEXT     |
| email      | TEXT     |
| password   | TEXT     |
| phone      | TEXT     |
| location   | TEXT     |
| created_at | DATETIME |

---

## Tabela: Products

Armazena os produtos cadastrados pelos feirantes.

| Campo       | Tipo     |
| ----------- | -------- |
| id          | INTEGER  |
| user_id     | INTEGER  |
| name        | TEXT     |
| description | TEXT     |
| price       | REAL     |
| quantity    | INTEGER  |
| category    | TEXT     |
| image_url   | TEXT     |
| available   | BOOLEAN  |
| created_at  | DATETIME |

---

## Tabela: Orders

Responsável pelo registro dos pedidos.

| Campo         | Tipo     |
| ------------- | -------- |
| id            | INTEGER  |
| user_id       | INTEGER  |
| seller_id     | INTEGER  |
| status        | TEXT     |
| delivery_type | TEXT     |
| contact_info  | TEXT     |
| created_at    | DATETIME |

---

## Tabela: Order_Items

Armazena os itens pertencentes a cada pedido.

| Campo      | Tipo    |
| ---------- | ------- |
| id         | INTEGER |
| order_id   | INTEGER |
| product_id | INTEGER |
| quantity   | INTEGER |
| price      | REAL    |

---

# 🌐 Endpoints da API

## Autenticação

### Registrar usuário

```http
POST /api/auth/register
```

### Realizar login

```http
POST /api/auth/login
```

### Verificar token

```http
GET /api/auth/verify
```

---

## Produtos

### Listar produtos

```http
GET /api/products
```

### Buscar produto por ID

```http
GET /api/products/:id
```

### Produtos de um vendedor

```http
GET /api/products/seller/:seller_id
```

### Criar produto

```http
POST /api/products
```

### Atualizar produto

```http
PUT /api/products/:id
```

### Excluir produto

```http
DELETE /api/products/:id
```

### Produtos por categoria

```http
GET /api/products/category/:category
```

### Pesquisa de produtos

```http
GET /api/products/search/:query
```

---

## Usuários

### Obter perfil

```http
GET /api/users/profile
```

### Atualizar perfil

```http
PUT /api/users/profile
```

### Perfil público do vendedor

```http
GET /api/users/:id/public
```

### Listar vendedores

```http
GET /api/users
```

---

# 🚀 Instalação e Execução

## Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/feira-digital.git
```

---

## Instalar Dependências do Backend

```bash
cd server
npm install
```

---

## Configurar Variáveis de Ambiente

Criar o arquivo `.env`:

```env
JWT_SECRET=sua_chave_secreta
PORT=5000
```

---

## Executar Backend

```bash
npm run dev
```

ou

```bash
npm start
```

---

## Executar Frontend

```bash
cd client
npm install
npm start
```

---

# ⚠️ Observações Importantes

- O banco SQLite é criado automaticamente na primeira execução.
- As senhas nunca são armazenadas em texto puro.
- Todas as operações de criação, edição e remoção de produtos exigem autenticação.
- O projeto utiliza arquitetura REST para comunicação entre frontend e backend.
- O sistema foi desenvolvido para fins acadêmicos e demonstra conceitos de desenvolvimento Full Stack.

# 👨‍💻 Equipe de Desenvolvimento

Projeto desenvolvido pelos alunos:

- **Jefferson Alves Andrade Salgado** — Desenvolvedor Principal, responsável pelo frontend, backend, banco de dados e integração do sistema.
- **Pedro Henrique Macegosa Novais** — Desenvolvedor Segundario, responsável pelos testes da aplicação, validação de funcionalidades e aspectos de segurança.
- **Tiago Xavier da Silva** — Participação na concepção da ideia do projeto, definição de requisitos e contribuições para o design.
- **Luiz Anselmo dos Santos** — Participação na concepção da ideia do projeto e contribuições para o design e experiência do usuário.

## 🎓 Orientação

**Professor(a): THIAGO FERAUCHE**

# 🎓 Finalidade Acadêmica

Este projeto foi desenvolvido como atividade acadêmica com o propósito de aplicar conhecimentos em:

- Desenvolvimento Web Full Stack
- APIs REST
- Banco de Dados Relacional
- Autenticação e Segurança
- Engenharia de Software
- Arquitetura Cliente-Servidor
