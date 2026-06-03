import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) { }

  // =========================
  // GET ALL USERS
  // =========================
  findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        npm: true,
        university: true,
      },
    });
  }

  // =========================
  // CREATE USER (SUPER ADMIN)
  // =========================
  async create(data: {
    name: string;
    email: string;
    password: string;
    role?: Role;
    npm?: string;
    university?: string;
  }) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    return this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: data.role || Role.STUDENT,
        npm: data.npm,
        university: data.university,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        npm: true,
        university: true,
      },
    });
  }

  // =========================
  // UPDATE USER
  // =========================
  async update(
    id: number,
    data: {
      name?: string;
      email?: string;
      password?: string;
      role?: Role;
      npm?: string;
      university?: string;
    },
  ) {
    const updateData: {
      name?: string;
      email?: string;
      password?: string;
      role?: Role;
      npm?: string;
      university?: string;
    } = {};

    if (data.name !== undefined) {
      updateData.name = data.name;
    }

    if (data.email !== undefined) {
      updateData.email = data.email;
    }

    if (data.role !== undefined) {
      updateData.role = data.role;
    }

    if (data.npm !== undefined) {
      updateData.npm = data.npm;
    }

    if (data.university !== undefined) {
      updateData.university = data.university;
    }

    if (data.password) {
      updateData.password = await bcrypt.hash(data.password, 10);
    }

    return this.prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        npm: true,
        university: true,
      },
    });
  }

  // =========================
  // DELETE USER
  // =========================
  remove(id: number) {
    return this.prisma.user.delete({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });
  }

  // =========================
  // MAKE ADMIN
  // =========================
  makeAdmin(id: number) {
    return this.prisma.user.update({
      where: { id },
      data: {
        role: Role.ADMIN,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });
  }

  // =========================
  // REMOVE ADMIN
  // =========================
  removeAdmin(id: number) {
    return this.prisma.user.update({
      where: { id },
      data: {
        role: Role.STUDENT,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });
  }

  // =========================
  // MAKE SUPER ADMIN
  // =========================
  makeSuperAdmin(id: number) {
    return this.prisma.user.update({
      where: { id },
      data: {
        role: Role.SUPER_ADMIN,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });
  }

  // =========================
  // GET USER BY ID
  // =========================
  findById(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  // =========================
  // COUNT SUPER ADMIN
  // =========================
  countSuperAdmin() {
    return this.prisma.user.count({
      where: {
        role: Role.SUPER_ADMIN,
      },
    });
  }
}
