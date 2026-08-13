# API de Estados e Cidades

Projeto desenvolvido para o desafio de estágio em Node.js. A ideia é simples: disponibilizar uma API para cadastrar e consultar estados e cidades, respeitando as regras de relacionamento entre eles.

## Tecnologias utilizadas

- Node.js
- TypeScript
- Express
- MySQL
- TypeORM
- Zod
- Swagger UI
- Jest e Supertest
- ESLint

## Como executar

### Pré-requisitos

- Node.js instalado
- MySQL em execução

### 1. Abre o terminal na pasta do projeto e nstale as dependências

```bash
npm install
```

### 2. Crie o banco de dados

No MySQL, execute:

```sql
CREATE DATABASE estados_cidades;
```

### 3. Configure o ambiente

O arquivo `.env` contém configurações locais, incluindo as credenciais do banco de dados, e não deve ser enviado ao GitHub.

Ao clonar o projeto pela primeira vez, copie o arquivo de exemplo:

```bash
copy .env.example .env
```

Em seguida, edite o arquivo `.env` e informe as credenciais do seu MySQL. Exemplo:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=sua_senha_do_mysql
DB_DATABASE=estados_cidades
DB_SYNCHRONIZE=true
SWAGGER_ENABLED=true
```

> Se o arquivo `.env` já existir, não execute o comando `copy`, pois ele sobrescreverá sua configuração atual.

### 4. Inicie o projeto

```bash
npm run dev
```

Com o servidor rodando, acesse:

- Swagger: `http://localhost:3000/api-docs`
- Health check: `http://localhost:3000/health`

## Endpoints principais

### Estados

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | `/api/estados` | Cria um estado |
| GET | `/api/estados` | Lista os estados |
| GET | `/api/estados/uf/:uf` | Busca um estado pela UF |
| GET | `/api/estados/:id` | Busca um estado pelo ID |
| PATCH | `/api/estados/:id` | Atualiza um estado |
| DELETE | `/api/estados/:id` | Exclui um estado logicamente |

### Cidades

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | `/api/cidades` | Cria uma cidade |
| GET | `/api/cidades` | Lista as cidades |
| GET | `/api/cidades/:id` | Busca uma cidade pelo ID |
| GET | `/api/cidades/uf/:uf?titulo=` | Busca cidades por UF e parte do nome |
| PATCH | `/api/cidades/:id` | Atualiza uma cidade |
| DELETE | `/api/cidades/:id` | Exclui uma cidade logicamente |

Exemplo para criar um estado:

```json
{
  "nome": "Paraná",
  "sigla": "PR"
}
```

Exemplo para criar uma cidade:

```json
{
  "nome": "Curitiba",
  "estadoId": "id-do-estado"
}
```

## Regras de negócio

- A UF precisa ter exatamente dois caracteres.
- Não pode existir mais de um estado com a mesma sigla ou nome.
- Toda cidade precisa estar ligada a um estado existente.
- Uma cidade não pode ter o mesmo nome de outra cidade no mesmo estado.
- O mesmo nome de cidade pode existir em estados diferentes.
- Não é possível excluir um estado que tenha cidades ativas cadastradas.
- As exclusões usam soft delete: o registro não some do banco, apenas deixa de aparecer nas consultas normais.

## Estrutura do projeto

```text
src/
├── app.ts                 # Configuração do Express, Swagger e rotas
├── index.ts               # Inicialização do servidor e banco
├── controllers/           # Recebem as requisições HTTP
├── services/              # Regras de negócio
├── database/
│   ├── entities/          # Entidades Estado e Cidade
│   ├── data-source.ts     # Configuração do MySQL
├── schemas/               # Validações com Zod
├── middlewares/           # Validação e tratamento de erros
├── routes/                # Definição das rotas
├── swagger.ts             # Documentação OpenAPI
└── __tests__/             # Testes automatizados
```

## Testes e qualidade

```bash
npm test
npm run lint
npm run typecheck
npm run build
```


## Decisões técnicas

### Por que Express?

Escolhi o Express por ser leve e simples de entender. Para este projeto, ele permitiu separar bem as responsabilidades sem adicionar muita complexidade.

### Como o projeto foi organizado?

Usei uma estrutura em camadas. As rotas encaminham a requisição, os controllers cuidam do HTTP e os services concentram as regras de negócio. Dessa forma, o código fica mais fácil de testar e manter.

### Quais dificuldades encontrei?

O principal ponto foi combinar soft delete com as regras de unicidade. Por exemplo, uma cidade excluída não deve aparecer na listagem nem impedir que uma nova cidade com o mesmo nome seja criada depois.

Também foi preciso ter atenção à ordem das rotas e à compatibilidade das consultas com MySQL, principalmente na busca por título parcial.

### O que eu faria diferente com mais tempo?

Eu adicionaria autenticação, segurança, mais testes unitários, além de adicionar o docker.

### Como usei Inteligência Artificial?

Usei IA para auxiliar no código e na documentação, assim agilizando os processos, corrigindo erros, deixando o código mais limpo e tornando a documentação mais simples e clara.

## Autor

[Paulo Xavier](https://github.com/pauloxvr)
