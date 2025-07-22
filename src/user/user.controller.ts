import { Controller, Get } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './entities/user.entity';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('getAllUsers')
  async getAllUsers() {
    return this.userService.findAll();
  }

  @Get('get_active_Users')
  async get_active_Users() {
    return this.userService.findactive();
  }
}
