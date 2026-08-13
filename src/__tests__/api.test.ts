import request from 'supertest';
import app from '@/app';
import { AppDataSource } from '@/database/data-source';

let cidadeDeTeste: { sigla: string; nome: string };

beforeAll(async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
});

afterAll(async () => {
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
});

describe('Estados API', () => {
  describe('POST /api/estados', () => {
    it('should create a new estado', async () => {
      const uniqueSuffix = Date.now().toString().slice(-6);
      const sigla = uniqueSuffix.slice(-2);
      const response = await request(app)
        .post('/api/estados')
        .send({
          nome: `Test State ${uniqueSuffix}`,
          sigla,
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.nome).toBe(`Test State ${uniqueSuffix}`);
      expect(response.body.sigla).toBe(sigla);
    });

    it('should fail if sigla is not 2 characters', async () => {
      const response = await request(app)
        .post('/api/estados')
        .send({
          nome: 'Test State',
          sigla: 'TSS',
        });

      expect(response.status).toBe(400);
    });
  });

  describe('GET /api/estados', () => {
    it('should list all estados', async () => {
      const response = await request(app).get('/api/estados');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('pagination');
    });
  });
});

describe('Cidades API', () => {
  describe('POST /api/cidades', () => {
    it('should create a new cidade', async () => {
      // First create a state
      const uniqueSuffix = Date.now().toString().slice(-6);
      const sigla = uniqueSuffix.slice(-2);
      const estadoRes = await request(app)
        .post('/api/estados')
        .send({
          nome: `Test State for City ${uniqueSuffix}`,
          sigla,
        });

      const estadoId = estadoRes.body.id;

      const response = await request(app)
        .post('/api/cidades')
        .send({
          nome: `Test City ${uniqueSuffix}`,
          estadoId,
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.nome).toBe(`Test City ${uniqueSuffix}`);
      expect(response.body.estadoId).toBe(estadoId);

      cidadeDeTeste = {
        sigla,
        nome: `Test City ${uniqueSuffix}`,
      };
    });
  });

  describe('GET /api/cidades/uf/:uf', () => {
    it('should find cities by UF and partial title', async () => {
      const response = await request(app)
        .get(`/api/cidades/uf/${cidadeDeTeste.sigla}`)
        .query({ titulo: 'Test City' });

      expect(response.status).toBe(200);
      expect(response.body.data).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ nome: cidadeDeTeste.nome }),
        ]),
      );
    });
  });

  describe('GET /api/cidades', () => {
    it('should list all cidades', async () => {
      const response = await request(app).get('/api/cidades');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('pagination');
    });
  });
});
