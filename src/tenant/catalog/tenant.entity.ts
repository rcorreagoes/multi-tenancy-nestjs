import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity()
export class Tenant {
  /** Valor enviado pelo cliente para se identificar. */
  @PrimaryColumn('varchar', { length: 255 })
  host!: string;

  /** Nome do banco de dados do tenant. */
  @Column('varchar', { length: 63, unique: true })
  name!: string;
}
