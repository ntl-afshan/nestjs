// role.entity.ts
import { IsOptional, IsString } from 'class-validator';
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class RoleDto {
  @IsString()
  name: string;

  @IsString()
  description?: string;

  @IsString()
  status?: string;
}
