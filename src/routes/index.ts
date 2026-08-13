import { Router } from 'express';
import { EstadoController } from '@/controllers/estado.controller';
import { CidadeController } from '@/controllers/cidade.controller';

const router = Router();
const estadoController = new EstadoController();
const cidadeController = new CidadeController();

// Estados routes
router.post(
  '/estados',
  (req, res, next) => estadoController.create(req, res, next),
);

router.get('/estados', (req, res, next) =>
  estadoController.findAll(req, res, next),
);

router.get('/estados/uf/:uf', (req, res, next) =>
  estadoController.findByUf(req, res, next),
);

router.get('/estados/:id', (req, res, next) =>
  estadoController.findById(req, res, next),
);

router.patch(
  '/estados/:id',
  (req, res, next) => estadoController.update(req, res, next),
);

router.delete('/estados/:id', (req, res, next) =>
  estadoController.delete(req, res, next),
);

// Cidades routes
router.post(
  '/cidades',
  (req, res, next) => cidadeController.create(req, res, next),
);

router.get('/cidades', (req, res, next) =>
  cidadeController.findAll(req, res, next),
);

router.get('/cidades/uf/:uf', (req, res, next) =>
  cidadeController.findByUfAndTitle(req, res, next),
);

router.get('/cidades/:id', (req, res, next) =>
  cidadeController.findById(req, res, next),
);

router.patch(
  '/cidades/:id',
  (req, res, next) => cidadeController.update(req, res, next),
);

router.delete('/cidades/:id', (req, res, next) =>
  cidadeController.delete(req, res, next),
);

export default router;
