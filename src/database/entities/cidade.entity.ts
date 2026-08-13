import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Estado } from './estado.entity';

@Entity('cidades')
@Index('IDX_CIDADE_ESTADO_ID', ['estadoId'])
export class Cidade {
  @PrimaryGeneratedColumn('uuid')
    id!: string;

  @Column({ type: 'varchar', length: 150 })
    nome!: string;

  @Column({ type: 'uuid' })
    estadoId!: string;

  @ManyToOne(() => Estado, (estado) => estado.cidades, {
    onDelete: 'RESTRICT',
    eager: true,
  })
  @JoinColumn({ name: 'estadoId' })
    estado!: Estado;

  @Column({ type: 'boolean', default: false })
    deletedAt!: boolean;

  @CreateDateColumn()
    createdAt!: Date;

  @UpdateDateColumn()
    updatedAt!: Date;
}
