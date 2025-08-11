import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('biblioteca')
export class Biblioteca {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 500, nullable: false })
  Nome: string;

  @Column({ length: 500, nullable: false })
  Autor: string;

  @Column({ length: 500, nullable: false })
  Serial: string;
}

