import {
  Body,
  Controller,
  Get,
  Delete,
  Put,
  Param,
  Post,
} from '@nestjs/common';
import { RolesService } from './roles.service';
import { Role } from './entities/role.entity';
import { RoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Controller('role')
export class RolesController {
  constructor(private readonly roleService: RolesService) {}

  @Get('getAllUsers')
  async getAllUsers() {
    return this.roleService.findAll();
  }

  // get
  @Get('get_active_Users')
  get_active_Users() {
    return this.roleService.findAll();
  }

  // post
  @Post('create')
  async createTask(@Body() createRoleDto: RoleDto): Promise<Role> {
    return this.roleService.create(createRoleDto);
  }

  // DELETE endpoint to delete task by ID
  @Delete('delete/:id')
  async deleteTask(@Param('id') id: number) {
    await this.roleService.delete(id);
    return { message: ` deleted successfully` };
  }

  @Put('update/:id')
  async updateTask(
    @Param('id') id: number,
    @Body() updateRoleDto: UpdateRoleDto, // ✅ object
  ): Promise<Role> {
    return this.roleService.update(id, updateRoleDto); // ✅ pass the data
  }
}
