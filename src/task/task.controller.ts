import { TaskService } from './task.service';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto'; // make sure this file exists
import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Delete,
  Param,
} from '@nestjs/common';

@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get('getAllUsers')
  async getAllUsers() {
    return this.taskService.findAll();
  }

  @Get('get_active_Users')
  async get_active_Users() {
    return this.taskService.findactive();
  }

  @Post('create')
  async createTask(@Body() createTaskDto: CreateTaskDto): Promise<Task> {
    return this.taskService.create(createTaskDto);
  }

  // DELETE endpoint to delete task by ID
  @Delete(':id')
  async deleteTask(@Param('id') id: number): Promise<void> {
    return this.taskService.delete(id);
  }
  // http://localhost:3000/task/2

  // Update task using the same DTO
  @Put(':id')
  async updateTask(
    @Param('id') id: number,
    @Body() createTaskDto: CreateTaskDto,
  ): Promise<Task> {
    return this.taskService.update(id, createTaskDto);
  }
  // http://localhost:3000/task/2
}
