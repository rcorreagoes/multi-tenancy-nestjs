import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('varchar', { length: 50 })
  name!: string;

  // select: false mantém a senha fora das consultas comuns.
  @Column('varchar', { length: 200, nullable: true, select: false })
  password?: string | null;
}
