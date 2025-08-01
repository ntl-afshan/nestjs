import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, type: 'varchar', nullable: true }) // TEMP fix
  email: string;

  @Column({ nullable: true })
  password: string;

  @Column({ nullable: true }) // TEMP FIX
  username: string;
}
