import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto'; // We’ll create this file next

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task) private taskRepository: Repository<Task>,
  ) {}

  async findAll(): Promise<Task[]> {
    return this.taskRepository.find();
  }

  async findactive(): Promise<Task[]> {
    return this.taskRepository.find({
      where: { status: 'active' },
    });
  }

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const newTask = this.taskRepository.create(createTaskDto);
    return this.taskRepository.save(newTask);
  }

  // Delete task by ID
  async delete(id: number): Promise<void> {
    const task = await this.taskRepository.findOne({
      where: { id }, // findOne expects an object, so we use the "where" condition
    });
    if (!task) {
      throw new Error('Task not found');
    }
    await this.taskRepository.delete(id);
  }

  async update(id: number, createTaskDto: CreateTaskDto): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id },
    });
    if (!task) {
      throw new Error('Task not found');
    }

    // Merge the incoming data (from CreateTaskDto) with the existing task
    Object.assign(task, createTaskDto);

    return this.taskRepository.save(task);
  }
}
