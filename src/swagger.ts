import { Express } from 'express';
import swaggerUi from 'swagger-ui-express';

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'API Estados e Cidades',
    description:
      'API REST para gerenciar Estados e Cidades do Brasil',
    version: '1.0.0',
    contact: {
      name: 'API Support',
      url: 'https://github.com/pauloxvr/estados-cidades-api',
    },
  },
  servers: [
    {
      url: 'http://localhost:3000/api',
      description: 'Development server',
    },
  ],
  paths: {
    '/estados': {
      post: {
        tags: ['Estados'],
        summary: 'Criar um novo Estado',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['nome', 'sigla'],
                properties: {
                  nome: {
                    type: 'string',
                    example: 'São Paulo',
                  },
                  sigla: {
                    type: 'string',
                    minLength: 2,
                    maxLength: 2,
                    example: 'SP',
                  },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Estado criado com sucesso',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Estado' },
              },
            },
          },
          '400': {
            description: 'Dados inválidos',
          },
          '409': {
            description: 'Estado já existe',
          },
        },
      },
      get: {
        tags: ['Estados'],
        summary: 'Listar todos os Estados',
        parameters: [
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', default: 1 },
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 100 },
          },
        ],
        responses: {
          '200': {
            description: 'Lista de Estados',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/PaginatedEstados' },
              },
            },
          },
        },
      },
    },
    '/estados/uf/{uf}': {
      get: {
        tags: ['Estados'],
        summary: 'Buscar Estado por UF',
        parameters: [
          {
            name: 'uf',
            in: 'path',
            required: true,
            schema: { type: 'string', example: 'SP' },
          },
        ],
        responses: {
          '200': {
            description: 'Estado encontrado',
          },
          '404': {
            description: 'Estado não encontrado',
          },
        },
      },
    },
    '/estados/{id}': {
      get: {
        tags: ['Estados'],
        summary: 'Buscar Estado por ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': {
            description: 'Estado encontrado',
          },
          '404': {
            description: 'Estado não encontrado',
          },
        },
      },
      patch: {
        tags: ['Estados'],
        summary: 'Atualizar Estado',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  nome: { type: 'string' },
                  sigla: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Estado atualizado',
          },
          '404': {
            description: 'Estado não encontrado',
          },
        },
      },
      delete: {
        tags: ['Estados'],
        summary: 'Deletar Estado',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '204': {
            description: 'Estado deletado',
          },
          '404': {
            description: 'Estado não encontrado',
          },
          '409': {
            description: 'Estado possui cidades',
          },
        },
      },
    },
    '/cidades': {
      post: {
        tags: ['Cidades'],
        summary: 'Criar uma nova Cidade',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['nome', 'estadoId'],
                properties: {
                  nome: {
                    type: 'string',
                    example: 'São Paulo',
                  },
                  estadoId: {
                    type: 'string',
                    format: 'uuid',
                  },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Cidade criada com sucesso',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Cidade' },
              },
            },
          },
          '400': {
            description: 'Dados inválidos',
          },
          '409': {
            description: 'Cidade já existe neste Estado',
          },
        },
      },
      get: {
        tags: ['Cidades'],
        summary: 'Listar todas as Cidades',
        parameters: [
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', default: 1 },
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 100 },
          },
        ],
        responses: {
          '200': {
            description: 'Lista de Cidades',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/PaginatedCidades' },
              },
            },
          },
        },
      },
    },
    '/cidades/{id}': {
      get: {
        tags: ['Cidades'],
        summary: 'Buscar Cidade por ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': {
            description: 'Cidade encontrada',
          },
          '404': {
            description: 'Cidade não encontrada',
          },
        },
      },
      patch: {
        tags: ['Cidades'],
        summary: 'Atualizar Cidade',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  nome: { type: 'string' },
                  estadoId: { type: 'string', format: 'uuid' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Cidade atualizada',
          },
          '404': {
            description: 'Cidade não encontrada',
          },
        },
      },
      delete: {
        tags: ['Cidades'],
        summary: 'Deletar Cidade',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '204': {
            description: 'Cidade deletada',
          },
          '404': {
            description: 'Cidade não encontrada',
          },
        },
      },
    },
    '/cidades/uf/{uf}': {
      get: {
        tags: ['Cidades'],
        summary: 'Buscar Cidades por UF e título parcial',
        parameters: [
          {
            name: 'uf',
            in: 'path',
            required: true,
            schema: { type: 'string', example: 'SP' },
          },
          {
            name: 'titulo',
            in: 'query',
            schema: { type: 'string', example: 'São' },
          },
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', default: 1 },
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 100 },
          },
        ],
        responses: {
          '200': {
            description: 'Lista de Cidades',
          },
          '404': {
            description: 'Estado não encontrado',
          },
        },
      },
    },
  },
  components: {
    schemas: {
      Estado: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          nome: { type: 'string', example: 'Paraná' },
          sigla: { type: 'string', example: 'PR' },
          deletedAt: { type: 'boolean', example: false },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Cidade: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          nome: { type: 'string', example: 'Curitiba' },
          estadoId: { type: 'string', format: 'uuid' },
          deletedAt: { type: 'boolean', example: false },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
          estado: { $ref: '#/components/schemas/Estado' },
        },
      },
      Pagination: {
        type: 'object',
        properties: {
          page: { type: 'integer', example: 1 },
          limit: { type: 'integer', example: 100 },
          total: { type: 'integer', example: 1 },
          pages: { type: 'integer', example: 1 },
        },
      },
      PaginatedEstados: {
        type: 'object',
        properties: {
          data: { type: 'array', items: { $ref: '#/components/schemas/Estado' } },
          pagination: { $ref: '#/components/schemas/Pagination' },
        },
      },
      PaginatedCidades: {
        type: 'object',
        properties: {
          data: { type: 'array', items: { $ref: '#/components/schemas/Cidade' } },
          pagination: { $ref: '#/components/schemas/Pagination' },
        },
      },
    },
  },
};

export function setupSwagger(app: Express) {
  app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument, {
      swaggerOptions: {
        persistAuthorization: true,
      },
    }),
  );
}
