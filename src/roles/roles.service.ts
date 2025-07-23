// user.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entities/role.entity';
import { RoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role) private roleRepository: Repository<Role>,
  ) {}

  async findAll(): Promise<Role[]> {
    return this.roleRepository.find();
  }

  async create(createRoleDto: RoleDto) {
    const newRole = this.roleRepository.create(createRoleDto);
    return this.roleRepository.save(newRole);
  }

  // Delete task by ID
  async delete(id: number): Promise<void> {
    const task = await this.roleRepository.findOne({
      where: { id }, // findOne expects an object, so we use the "where" condition
    });
    if (!task) {
      throw new Error('Task not found');
    }
    await this.roleRepository.delete(id);
  }
  // async update(id: number, createTaskDto: UpdateRoleDto): Promise<Role> {
  //   const task = await this.roleRepository.findOne({
  //     where: { id },
  //   });
  //   if (!task) {
  //     // throw new Error('Task not found');
  //     throw new NotFoundException(`Role with ID ${id} not found`);
  //   }

  //   // Merge the incoming data (from CreateTaskDto) with the existing task
  //   Object.assign(task, UpdateRoleDto);

  //   return this.roleRepository.save(task);
  // }
  async update(id: number, updateRoleDto: UpdateRoleDto): Promise<Role> {
    const task = await this.roleRepository.findOne({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }
    Object.assign(task, updateRoleDto);
    return this.roleRepository.save(task);
  }
}
