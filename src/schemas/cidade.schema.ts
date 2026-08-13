import { z } from 'zod';

export const CreateCidadeSchema = z.object({
  nome: z
    .string()
    .min(1, 'Nome é obrigatório')
    .max(150, 'Nome deve ter no máximo 150 caracteres'),
  estadoId: z.string().uuid('Estado ID deve ser um UUID válido'),
});

export const UpdateCidadeSchema = CreateCidadeSchema.partial();

export const CidadeResponseSchema = z.object({
  id: z.string().uuid(),
  nome: z.string(),
  estadoId: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CreateCidadeDto = z.infer<typeof CreateCidadeSchema>;
export type UpdateCidadeDto = z.infer<typeof UpdateCidadeSchema>;
