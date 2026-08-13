import { Request, Response, NextFunction } from 'express';
import { CidadeService } from '@/services/cidade.service';
import { CreateCidadeSchema, UpdateCidadeSchema } from '@/schemas/cidade.schema';
import { PaginationSchema } from '@/schemas/pagination.schema';

export class CidadeController {
  private service: CidadeService;

  constructor() {
    this.service = new CidadeService();
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = CreateCidadeSchema.parse(req.body);
      const cidade = await this.service.create(validatedData);
      res.status(201).json(cidade);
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

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const cidade = await this.service.findById(id);
      res.json(cidade);
    } catch (error) {
      next(error);
    }
  }

  async findByUfAndTitle(req: Request, res: Response, next: NextFunction) {
    try {
      const { uf } = req.params;
      const { titulo } = req.query;
      const { page, limit } = PaginationSchema.parse(req.query);
      const skip = (page - 1) * limit;

      const result = await this.service.findByUfAndTitle(
        uf.toUpperCase(),
        titulo as string,
        skip,
        limit,
      );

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

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const validatedData = UpdateCidadeSchema.parse(req.body);
      const cidade = await this.service.update(id, validatedData);
      res.json(cidade);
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
