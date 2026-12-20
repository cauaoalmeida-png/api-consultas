# api-consultas

Sistema de Agendamento Médico — API REST em Express, organizada no padrão **MVC**, com validação estrita de dados via **Zod** (schemas + middleware try/catch).

## Estrutura

```
api-consultas/
├── server.js                        # ponto de entrada, na raiz
└── src/
    ├── controllers/
    │   └── consultaController.js    # listAll, getById, create
    ├── routes/
    │   └── consultaRoutes.js        # rotas + middleware de validação Zod
    └── schemas/
        └── consultaSchema.js        # createConsultaSchema, consultaIdParamSchema
```

## Como rodar

```bash
npm install
npm run dev
```

O servidor sobe em `http://localhost:3000` (script `dev` executa `nodemon server.js`).

## Rotas disponíveis

| Método | Rota              | Descrição                                                |
|--------|-------------------|-----------------------------------------------------------|
| GET    | `/`               | Mensagem de boas-vindas                                   |
| GET    | `/consultas`      | Lista todas as consultas                                  |
| GET    | `/consultas/:id`  | Valida o `:id` (Zod) → busca a consulta (200 ou 404)       |
| POST   | `/consultas`      | Valida o corpo (Zod) → cadastra a consulta (201)           |

## Validação com Zod

- `createConsultaSchema`: exige `id` inteiro positivo e `paciente`/`medico`/`especialidade` com no mínimo 3 caracteres, cada regra com mensagem de erro customizada.
- `consultaIdParamSchema`: usa `.refine()` + `.transform()` para garantir que o `:id` da URL seja convertível para número, já retornando-o convertido.
- As rotas `POST /` e `GET /:id` têm um middleware que roda `schema.parse(...)` dentro de um `try`. Se passar, chama `next()` e segue para o controller. Se falhar, o `catch` responde **400 Bad Request** com as mensagens extraídas de `error.issues`, sem derrubar o servidor.

## Roteiro de testes (Thunder Client / curl)

```bash
# Sucesso
curl http://localhost:3000/
curl http://localhost:3000/consultas
curl http://localhost:3000/consultas/1
curl http://localhost:3000/consultas/99          # 404

# Validação do parâmetro de URL -> 400
curl http://localhost:3000/consultas/abc

# Cadastro válido -> 201
curl -X POST http://localhost:3000/consultas \
  -H "Content-Type: application/json" \
  -d '{"id":3,"paciente":"Lucas Pereira","medico":"Dra. Juliana Ramos","especialidade":"Dermatologia"}'

# Cadastro inválido (id texto + nome curto) -> 400
curl -X POST http://localhost:3000/consultas \
  -H "Content-Type: application/json" \
  -d '{"id":"tres","paciente":"An","medico":"Dr. X","especialidade":"Clinica"}'
```

Todos os cenários foram validados manualmente: 200/201/404/400 nos casos corretos, e o `catch` do Zod nunca derruba o servidor.
