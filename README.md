# API do Planejador de Casamento

API REST completa para gerenciar dados do planejador de casamento.

## 🚀 Início Rápido

```bash
# Instalar dependências
npm install

# Inicializar banco de dados
npm run init-db

# Executar em desenvolvimento
npm run dev

# Executar em produção
npm start
```

## 📊 Endpoints

### Orçamento (`/api/budget`)

- **GET** `/api/budget` - Listar todos os itens
- **GET** `/api/budget/:id` - Buscar item específico
- **POST** `/api/budget` - Criar novo item
- **PUT** `/api/budget/:id` - Atualizar item
- **DELETE** `/api/budget/:id` - Deletar item

### Convidados (`/api/guests`)

- **GET** `/api/guests` - Listar todos os convidados
- **GET** `/api/guests/:id` - Buscar convidado específico
- **POST** `/api/guests` - Criar novo convidado
- **PUT** `/api/guests/:id` - Atualizar convidado
- **DELETE** `/api/guests/:id` - Deletar convidado

### Músicas (`/api/music`)

- **GET** `/api/music` - Listar todas as músicas
- **GET** `/api/music/:id` - Buscar música específica
- **POST** `/api/music` - Criar nova música
- **PUT** `/api/music/:id` - Atualizar música
- **DELETE** `/api/music/:id` - Deletar música

### Estatísticas (`/api/stats`)

- **GET** `/api/stats` - Obter estatísticas gerais

### Health Check (`/api/health`)

- **GET** `/api/health` - Verificar status da API

## 📝 Exemplos de Uso

### Criar item do orçamento

```bash
curl -X POST http://localhost:3001/api/budget \
  -H "Content-Type: application/json" \
  -d '{
    "categoria": "Doces & Bolo",
    "item": "Brigadeiro",
    "qtd": 100,
    "valorUnit": 2.50,
    "status": "Pendente"
  }'
```

### Atualizar RSVP de convidado

```bash
curl -X PUT http://localhost:3001/api/guests/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "grupo": "Família",
    "rsvp": "Confirmado",
    "lado": "Noivo"
  }'
```

### Adicionar nova música

```bash
curl -X POST http://localhost:3001/api/music \
  -H "Content-Type: application/json" \
  -d '{
    "momento": "Entrada da Noiva",
    "musica": "Canção do Amor",
    "artista": "Roberto Carlos",
    "status": "Definido"
  }'
```

## 🗄️ Estrutura do Banco

### Tabela `budget`

- `id` (INTEGER PRIMARY KEY)
- `categoria` (TEXT)
- `item` (TEXT)
- `qtd` (INTEGER)
- `valorUnit` (REAL)
- `valorPago` (REAL)
- `status` (TEXT)
- `createdAt` (DATETIME)
- `updatedAt` (DATETIME)

### Tabela `guests`

- `id` (INTEGER PRIMARY KEY)
- `nome` (TEXT)
- `grupo` (TEXT)
- `rsvp` (TEXT)
- `lado` (TEXT)
- `createdAt` (DATETIME)
- `updatedAt` (DATETIME)

### Tabela `music`

- `id` (INTEGER PRIMARY KEY)
- `momento` (TEXT)
- `musica` (TEXT)
- `artista` (TEXT)
- `status` (TEXT)
- `createdAt` (DATETIME)
- `updatedAt` (DATETIME)

## 🔧 Configuração

- **Porta**: 3001 (configurável via `PORT`)
- **Banco**: SQLite (`wedding.db`)
- **CORS**: Habilitado para todas as origens

## 📊 Resposta de Estatísticas

```json
{
  "budget": {
    "totalOrcado": 1200.0,
    "totalPago": 0.0,
    "aPagar": 1200.0
  },
  "guests": {
    "total": 60,
    "confirmados": 0,
    "pendentes": 60,
    "recusados": 0
  },
  "music": {
    "total": 14,
    "definidas": 8,
    "pendentes": 6
  }
}
```

## 🛠️ Tecnologias

- **Node.js** - Runtime
- **Express** - Framework web
- **SQLite3** - Banco de dados
- **CORS** - Cross-origin requests
- **Body-parser** - Parsing de requisições

## 📝 Logs

A API registra todas as requisições no console:

```
2024-01-15T10:30:00.000Z - GET /api/budget
2024-01-15T10:30:01.000Z - POST /api/guests
```

## 🚨 Tratamento de Erros

- **400**: Dados inválidos
- **404**: Recurso não encontrado
- **500**: Erro interno do servidor

Todas as respostas de erro seguem o formato:

```json
{
  "error": "Mensagem de erro"
}
```
