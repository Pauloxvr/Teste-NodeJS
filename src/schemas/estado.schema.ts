import { z } from 'zod';

export const CreateEstadoSchema = z.object({
  nome: z
    .string()
    .min(1, 'Nome é obrigatório')
    .max(100, 'Nome deve ter no máximo 100 caracteres'),
  sigla: z
    .string()
    .length(2, 'Sigla deve ter exatamente 2 caracteres')
    .toUpperCase(),
});

export const UpdateEstadoSchema = CreateEstadoSchema.partial();

export const EstadoResponseSchema = z.object({
  id: z.string().uuid(),
  nome: z.string(),
  sigla: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CreateEstadoDto = z.infer<typeof CreateEstadoSchema>;
export type UpdateEstadoDto = z.infer<typeof UpdateEstadoSchema>;
