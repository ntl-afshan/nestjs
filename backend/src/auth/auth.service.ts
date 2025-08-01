import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async register(createUserDto: CreateUserDto) {
    const { email, username, password } = createUserDto;

    const hashedPassword = await bcrypt.hash(password, 10);
    return this.usersService.create(email, hashedPassword, username);
  }

  async login(email: string, plainPassword: string) {
    console.log('🔍 Attempting login for:', email);

    const user = await this.usersService.findByEmail(email);

    if (!user) {
      console.log('❌ User not found');
      throw new NotFoundException('User with this email does not exist');
    }

    console.log('✅ User found, comparing passwords...');
    const isPasswordValid = await bcrypt.compare(plainPassword, user.password);

    if (!isPasswordValid) {
      console.log('❌ Password mismatch');
      throw new UnauthorizedException('Incorrect password');
    }

    console.log('✅ Password correct, returning user');
    return {
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
      },
    };
  }
}
