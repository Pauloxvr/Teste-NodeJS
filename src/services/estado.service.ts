import { AppDataSource } from '@/database/data-source';
import { Estado } from '@/database/entities/estado.entity';
import { Cidade } from '@/database/entities/cidade.entity';
import { AppError } from '@/middlewares/error-handler';
import { CreateEstadoDto, UpdateEstadoDto } from '@/schemas/estado.schema';

export class EstadoService {
  private repository = AppDataSource.getRepository(Estado);
  private cidadeRepository = AppDataSource.getRepository(Cidade);

  async create(data: CreateEstadoDto): Promise<Estado> {
    // Verifica se a sigla já existe
    const estadoExists = await this.repository.findOne({
      where: { sigla: data.sigla, deletedAt: false },
    });

    if (estadoExists) {
      throw new AppError(
        `Já existe um Estado com a sigla ${data.sigla}`,
        409,
      );
    }

    // Verifica se o nome já existe
    const nomeExists = await this.repository.findOne({
      where: { nome: data.nome, deletedAt: false },
    });

    if (nomeExists) {
      throw new AppError(
        `Já existe um Estado com o nome ${data.nome}`,
        409,
      );
    }

    const estado = this.repository.create(data);
    return await this.repository.save(estado);
  }

  async findAll(skip: number = 0, take: number = 100): Promise<{ data: Estado[], total: number }> {
    const [data, total] = await this.repository.findAndCount({
      where: { deletedAt: false },
      skip,
      take,
      order: { nome: 'ASC' },
    });

    return { data, total };
  }

  async findByUf(sigla: string): Promise<Estado> {
    const estado = await this.repository.findOne({
      where: { sigla, deletedAt: false },
    });

    if (!estado) {
      throw new AppError(`Estado com sigla ${sigla} não encontrado`, 404);
    }

    return estado;
  }

  async findById(id: string): Promise<Estado> {
    const estado = await this.repository.findOne({
      where: { id, deletedAt: false },
      relations: ['cidades'],
    });

    if (!estado) {
      throw new AppError(`Estado com ID ${id} não encontrado`, 404);
    }

    return estado;
  }

  async update(id: string, data: UpdateEstadoDto): Promise<Estado> {
    const estado = await this.findById(id);

    // Ao alterar a sigla, verifica se ela já existe
    if (data.sigla && data.sigla !== estado.sigla) {
      const estadoExists = await this.repository.findOne({
        where: { sigla: data.sigla, deletedAt: false },
      });

      if (estadoExists) {
        throw new AppError(
          `Já existe um Estado com a sigla ${data.sigla}`,
          409,
        );
      }
    }

    // Ao alterar o nome, verifica se ele já existe
    if (data.nome && data.nome !== estado.nome) {
      const nomeExists = await this.repository.findOne({
        where: { nome: data.nome, deletedAt: false },
      });

      if (nomeExists) {
        throw new AppError(
          `Já existe um Estado com o nome ${data.nome}`,
          409,
        );
      }
    }

    Object.assign(estado, data);
    return await this.repository.save(estado);
  }

  async delete(id: string): Promise<void> {
    const estado = await this.findById(id);
    const cidadesAtivas = await this.cidadeRepository.count({
      where: { estadoId: id, deletedAt: false },
    });

    if (cidadesAtivas > 0) {
      throw new AppError(
        `Não é possível excluir o Estado ${estado.nome} pois existem cidades cadastradas`,
        409,
      );
    }

    // Exclusão lógica
    estado.deletedAt = true;
    await this.repository.save(estado);
  }
}
