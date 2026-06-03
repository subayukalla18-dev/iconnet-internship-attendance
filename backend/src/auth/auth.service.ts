import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) { }

  // =========================
  // REGISTER
  // =========================
  async register(data: RegisterDto) {
    if (!data || !data.email || !data.password) {
      throw new UnauthorizedException('Data register tidak lengkap');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email.toLowerCase(), // 🔥 FIX
        password: hashedPassword,
        npm: data.npm,
        university: data.university,
        role: 'STUDENT',
      },
    });

    return {
      message: 'User registered successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        npm: user.npm,
        university: user.university,
        role: user.role,
        createdAt: user.createdAt,
      },
    };
  }

  // =========================
  // LOGIN
  // =========================
  async login(data: LoginDto) {
    try {
      console.log('LOGIN REQUEST:', data);

      if (!data || !data.email || !data.password) {
        throw new UnauthorizedException('Data login tidak lengkap');
      }

      const email = data.email.toLowerCase();

      const user = await this.prisma.user.findUnique({
        where: { email },
      });

      console.log('USER DB:', user);

      if (!user) {
        throw new UnauthorizedException('Email tidak ditemukan');
      }

      const passwordMatch = await bcrypt.compare(data.password, user.password);

      console.log('PASSWORD MATCH:', passwordMatch);

      if (!passwordMatch) {
        throw new UnauthorizedException('Password salah');
      }

      const payload = {
        sub: user.id,
        email: user.email,
        role: user.role,
      };

      const token = this.jwtService.sign(payload);

      return {
        access_token: token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          npm: user.npm,
          university: user.university,
        },
      };
    } catch (error) {
      console.log('LOGIN ERROR:', error);
      throw error;
    }
  }
}
