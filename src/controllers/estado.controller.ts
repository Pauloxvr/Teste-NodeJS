import { Request, Response, NextFunction } from 'express';
import { EstadoService } from '@/services/estado.service';
import { CreateEstadoSchema, UpdateEstadoSchema } from '@/schemas/estado.schema';
import { PaginationSchema } from '@/schemas/pagination.schema';

export class EstadoController {
  private service: EstadoService;

  constructor() {
    this.service = new EstadoService();
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = CreateEstadoSchema.parse(req.body);
      const estado = await this.service.create(validatedData);
      res.status(201).json(estado);
    } catch (error) {
      next(error);
    }
  }

  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { page, limit } = PaginationSchema.parse(req.query);
      const skip = (page - 1) * limit;

      const result = await this.service.findAll(skip, limit);
      res.json({
        data: result.data,
        pagination: {
          page,
          limit,
          total: result.total,
          pages: Math.ceil(result.total / limit),
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async findByUf(req: Request, res: Response, next: NextFunction) {
    try {
      const { uf } = req.params;
      const estado = await this.service.findByUf(uf.toUpperCase());
      res.json(estado);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const estado = await this.service.findById(id);
      res.json(estado);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const validatedData = UpdateEstadoSchema.parse(req.body);
      const estado = await this.service.update(id, validatedData);
      res.json(estado);
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await this.service.delete(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
