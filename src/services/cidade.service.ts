import { AppDataSource } from '@/database/data-source';
import { Cidade } from '@/database/entities/cidade.entity';
import { Estado } from '@/database/entities/estado.entity';
import { AppError } from '@/middlewares/error-handler';
import { CreateCidadeDto, UpdateCidadeDto } from '@/schemas/cidade.schema';

export class CidadeService {
  private repository = AppDataSource.getRepository(Cidade);
  private estadoRepository = AppDataSource.getRepository(Estado);

  async create(data: CreateCidadeDto): Promise<Cidade> {
    // Verifica se o estado existe
    const estado = await this.estadoRepository.findOne({
      where: { id: data.estadoId, deletedAt: false },
    });

    if (!estado) {
      throw new AppError(`Estado com ID ${data.estadoId} não encontrado`, 404);
    }

    // Verifica se já existe uma cidade com o mesmo nome no estado
    const cidadeExists = await this.repository.findOne({
      where: { nome: data.nome, estadoId: data.estadoId, deletedAt: false },
    });

    if (cidadeExists) {
      throw new AppError(
        `Já existe uma Cidade com o nome ${data.nome} neste Estado`,
        409,
      );
    }

    const cidade = this.repository.create(data);
    return await this.repository.save(cidade);
  }

  async findAll(skip: number = 0, take: number = 100): Promise<{ data: Cidade[], total: number }> {
    const [data, total] = await this.repository.findAndCount({
      where: { deletedAt: false },
      relations: ['estado'],
      skip,
      take,
      order: { nome: 'ASC' },
    });

    return { data, total };
  }

  async findById(id: string): Promise<Cidade> {
    const cidade = await this.repository.findOne({
      where: { id, deletedAt: false },
      relations: ['estado'],
    });

    if (!cidade) {
      throw new AppError(`Cidade com ID ${id} não encontrado`, 404);
    }

    return cidade;
  }

  async findByUfAndTitle(uf: string, titulo?: string, skip: number = 0, take: number = 100): Promise<{ data: Cidade[], total: number }> {
    const estado = await this.estadoRepository.findOne({
      where: { sigla: uf, deletedAt: false },
    });

    if (!estado) {
      throw new AppError(`Estado com sigla ${uf} não encontrado`, 404);
    }

    const query = this.repository.createQueryBuilder('cidade')
      .where('cidade.estadoId = :estadoId', { estadoId: estado.id })
      .andWhere('cidade.deletedAt = false')
      .leftJoinAndSelect('cidade.estado', 'estado');

    if (titulo) {
      query.andWhere('cidade.nome LIKE :titulo', { titulo: `%${titulo}%` });
    }

    const [data, total] = await query
      .orderBy('cidade.nome', 'ASC')
      .skip(skip)
      .take(take)
      .getManyAndCount();

    return { data, total };
  }

  async update(id: string, data: UpdateCidadeDto): Promise<Cidade> {
    const cidade = await this.findById(id);

    // Ao alterar o estado, verifica se o novo estado existe
    if (data.estadoId && data.estadoId !== cidade.estadoId) {
      const novoEstado = await this.estadoRepository.findOne({
        where: { id: data.estadoId, deletedAt: false },
      });

      if (!novoEstado) {
        throw new AppError(`Estado com ID ${data.estadoId} não encontrado`, 404);
      }

      // Verifica se o nome já existe no novo estado
      const cidadeExists = await this.repository.findOne({
        where: { nome: data.nome || cidade.nome, estadoId: data.estadoId, deletedAt: false },
      });

      if (cidadeExists) {
        throw new AppError(
          `Já existe uma Cidade com o nome ${data.nome || cidade.nome} neste Estado`,
          409,
        );
      }
    }

    // Ao alterar o nome, verifica se ele já existe no estado
    if (data.nome && data.nome !== cidade.nome) {
      const cidadeExists = await this.repository.findOne({
        where: { nome: data.nome, estadoId: data.estadoId || cidade.estadoId, deletedAt: false },
      });

      if (cidadeExists) {
        throw new AppError(
          `Já existe uma Cidade com o nome ${data.nome} neste Estado`,
          409,
        );
      }
    }

    Object.assign(cidade, data);
    return await this.repository.save(cidade);
  }

  async delete(id: string): Promise<void> {
    const cidade = await this.findById(id);

    // Exclusão lógica
    cidade.deletedAt = true;
    await this.repository.save(cidade);
  }
}
