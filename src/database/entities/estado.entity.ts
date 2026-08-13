import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { Cidade } from './cidade.entity';

@Entity('estados')
export class Estado {
  @PrimaryGeneratedColumn('uuid')
    id!: string;

  @Column({ type: 'varchar', length: 100 })
    nome!: string;

  @Index('IDX_ESTADO_SIGLA')
  @Column({ type: 'varchar', length: 2 })
    sigla!: string;

  @OneToMany(() => Cidade, (cidade) => cidade.estado, {
    cascade: false,
    onDelete: 'RESTRICT',
  })
    cidades!: Cidade[];

  @Column({ type: 'boolean', default: false })
    deletedAt!: boolean;

  @CreateDateColumn()
    createdAt!: Date;

  @UpdateDateColumn()
    updatedAt!: Date;
}
