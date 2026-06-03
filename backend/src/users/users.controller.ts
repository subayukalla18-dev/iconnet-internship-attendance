import {
  Controller,
  Get,
  Delete,
  Patch,
  Post,
  Param,
  Body,
  UseGuards,
  Req,
  ForbiddenException,
} from '@nestjs/common';

import { Request } from 'express';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { Role } from '@prisma/client';

import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) { }

  // =========================
  // GET ALL USERS
  // =========================
  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@Req() req: Request) {
    if (req.user.role !== Role.ADMIN && req.user.role !== Role.SUPER_ADMIN) {
      throw new ForbiddenException('No access');
    }

    return this.usersService.findAll();
  }

  // =========================
  // CREATE USER (SUPER ADMIN ONLY)
  // =========================
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() body: CreateUserDto, @Req() req: Request) {
    if (req.user.role !== Role.SUPER_ADMIN) {
      throw new ForbiddenException('Only super admin');
    }

    // 🔥 VALIDASI STUDENT
    if (body.role === Role.STUDENT) {
      if (!body.npm || !body.university) {
        throw new ForbiddenException('Student wajib isi npm dan university');
      }
    }

    return this.usersService.create(body);
  }

  // =========================
  // UPDATE USER
  // =========================
  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() body: UpdateUserDto,
    @Req() req: Request,
  ) {
    const userId = Number(id);
    const target = await this.usersService.findById(userId);

    if (!target) {
      throw new ForbiddenException('User tidak ditemukan');
    }

    // 🔥 FIX VALIDASI STUDENT
    if (target.role === Role.STUDENT) {
      if (
        (body.npm !== undefined || body.university !== undefined) &&
        (!body.npm || !body.university)
      ) {
        throw new ForbiddenException('npm & university wajib diisi');
      }
    }

    // ❌ ADMIN RULE
    if (req.user.role === Role.ADMIN) {
      if (target.role !== Role.STUDENT) {
        throw new ForbiddenException('Admin hanya bisa edit student');
      }

      // ❌ admin gak boleh ubah role
      if (body.role) {
        throw new ForbiddenException('Admin tidak bisa ubah role');
      }
    }

    // ❌ tidak bisa ubah role sendiri
    if (req.user.id === userId && body.role) {
      throw new ForbiddenException('Tidak bisa ubah role sendiri');
    }

    return this.usersService.update(userId, body);
  }

  // =========================
  // DELETE USER
  // =========================
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: Request) {
    const userId = Number(id);
    const target = await this.usersService.findById(userId);

    if (!target) {
      throw new ForbiddenException('User tidak ditemukan');
    }

    // ❌ tidak bisa hapus diri sendiri
    if (req.user.id === userId) {
      throw new ForbiddenException('Tidak bisa hapus akun sendiri');
    }

    // ADMIN RULE
    if (req.user.role === Role.ADMIN) {
      if (target.role !== Role.STUDENT) {
        throw new ForbiddenException('Admin hanya bisa hapus student');
      }
    }

    // SUPER ADMIN RULE
    if (req.user.role === Role.SUPER_ADMIN) {
      if (target.role === Role.SUPER_ADMIN) {
        const count = await this.usersService.countSuperAdmin();

        if (count === 1) {
          throw new ForbiddenException('Tidak bisa hapus super admin terakhir');
        }
      }
    }

    return this.usersService.remove(userId);
  }

  // =========================
  // MAKE ADMIN
  // =========================
  @UseGuards(JwtAuthGuard)
  @Patch(':id/make-admin')
  async makeAdmin(@Param('id') id: string, @Req() req: Request) {
    const userId = Number(id);

    if (req.user.role !== Role.SUPER_ADMIN) {
      throw new ForbiddenException('Only super admin');
    }

    return this.usersService.makeAdmin(userId);
  }

  // =========================
  // REMOVE ADMIN
  // =========================
  @UseGuards(JwtAuthGuard)
  @Patch(':id/remove-admin')
  async removeAdmin(@Param('id') id: string, @Req() req: Request) {
    const userId = Number(id);

    if (req.user.role !== Role.SUPER_ADMIN) {
      throw new ForbiddenException('Only super admin');
    }

    // ❌ tidak bisa remove role sendiri
    if (req.user.id === userId) {
      throw new ForbiddenException('Tidak bisa membatalkan role sendiri');
    }

    return this.usersService.removeAdmin(userId);
  }

  // =========================
  // MAKE SUPER ADMIN
  // =========================
  @UseGuards(JwtAuthGuard)
  @Patch(':id/make-super-admin')
  async makeSuperAdmin(@Param('id') id: string, @Req() req: Request) {
    const userId = Number(id);

    if (req.user.role !== Role.SUPER_ADMIN) {
      throw new ForbiddenException('Only super admin');
    }

    return this.usersService.makeSuperAdmin(userId);
  }
}
