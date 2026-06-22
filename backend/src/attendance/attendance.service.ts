import {
  Injectable,
  BadRequestException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { getDistance } from 'geolib';
import { Role } from '@prisma/client';

const isDev = true;

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) { }

  private STATUS = {
    HADIR: 'HADIR',
    TIDAK_HADIR: 'TIDAK_HADIR',
  };

  private officeLat = -5.377559;
  private officeLng = 105.277265;
  private officeRadius = 100;
  private officeIPPrefix = '192.168.1.';

  // 🔥 FIX TIMEZONE (LOCAL)
  private getTodayRange() {
    const now = new Date();

    const start = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      0,
      0,
      0,
      0,
    );

    const end = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      23,
      59,
      59,
      999,
    );

    return { start, end };
  }

  // =========================
  // CHECK IN
  // =========================
  async checkIn(
    userId: number,
    lat: number,
    lng: number,
    ip: string,
    photoIn?: string,
  ) {
    const now = new Date();

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || user.role !== Role.STUDENT) {
      throw new ForbiddenException('Hanya student yang boleh absen');
    }

    if (!isDev && (!ip || !ip.startsWith(this.officeIPPrefix))) {
      throw new ForbiddenException('Harus menggunakan WiFi kantor');
    }

    const { start, end } = this.getTodayRange();

    const todayAttendance = await this.prisma.attendance.findFirst({
      where: {
        userId,
        createdAt: { gte: start, lte: end }, // 🔥 FIX
      },
    });

    if (todayAttendance) {
      throw new ConflictException('Sudah check in hari ini');
    }

    return this.prisma.attendance.create({
      data: {
        userId,
        createdAt: now,
        checkIn: now,
        status: this.STATUS.HADIR,
        photoIn,
      },
    });
  }

  // =========================
  // CHECK OUT
  // =========================
  async checkOut(
    userId: number,
    photoOut?: string,
    activity?: string,
    reason?: string,
  ) {
    const now = new Date();

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || user.role !== Role.STUDENT) {
      throw new ForbiddenException('Hanya student yang boleh absen');
    }

    const { start, end } = this.getTodayRange();

    const attendance = await this.prisma.attendance.findFirst({
      where: {
        userId,
        createdAt: { gte: start, lte: end }, // 🔥 FIX
      },
    });

    if (!attendance) {
      throw new BadRequestException('Belum check in hari ini');
    }

    if (attendance.checkOut) {
      throw new BadRequestException('Sudah check out hari ini');
    }

    // 🔥 WAJIB ISI KEGIATAN
    if (!activity || activity.trim() === '') {
      throw new BadRequestException('Kegiatan harian wajib diisi');
    }

    const updated = await this.prisma.attendance.update({
      where: { id: attendance.id },
      data: {
        checkOut: now,
        photoOut,
        activity,
        reason,
      },
    });

    const diffMs =
      new Date(now).getTime() - new Date(attendance.checkIn).getTime();

    const workHours = Number((diffMs / (1000 * 60 * 60)).toFixed(2));

    return {
      ...updated,
      workHours,
    };
  }

  // =========================
  // TODAY
  async getToday(userId: number) {
    const { start, end } = this.getTodayRange();

    return this.prisma.attendance.findFirst({
      where: {
        userId,
        createdAt: { gte: start, lte: end }, // 🔥 FIX
      },
    });
  }

  // =========================
  // HISTORY
  async getHistory(userId: number) {
    return this.prisma.attendance.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  // =========================
  // ADMIN - ALL DATA
  async getAllAttendance() {
    const { start, end } = this.getTodayRange();

    // 🔥 ambil semua student
    const users = await this.prisma.user.findMany({
      where: { role: Role.STUDENT },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    // 🔥 ambil attendance hari ini saja
    const attendances = await this.prisma.attendance.findMany({
      where: {
        createdAt: {
          gte: start,
          lte: end,
        },
      },
    });

    // 🔥 mapping user + attendance
    const result = users.map((user) => {
      const attendance = attendances.find((a) => a.userId === user.id);

      if (!attendance) {
        return {
          id: user.id,
          user,
          status: 'TIDAK HADIR',
          checkIn: null,
          checkOut: null,
          createdAt: null,
        };
      }

      return {
        ...attendance,
        user,
      };
    });

    return result;
  }

  // =========================
  // 🔥 NEW: GET BY DATE
  // =========================
  async getAttendanceByDate(date: string) {
    const selected = date ? new Date(date) : new Date();

    const start = new Date(
      selected.getFullYear(),
      selected.getMonth(),
      selected.getDate(),
      0,
      0,
      0,
      0,
    );

    const end = new Date(
      selected.getFullYear(),
      selected.getMonth(),
      selected.getDate(),
      23,
      59,
      59,
      999,
    );

    // 🔥 ambil semua student
    const users = await this.prisma.user.findMany({
      where: { role: Role.STUDENT },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    // 🔥 ambil attendance sesuai tanggal
    const attendances = await this.prisma.attendance.findMany({
      where: {
        createdAt: {
          gte: start,
          lte: end,
        },
      },
    });

    // 🔥 mapping user + attendance
    const result = users.map((user) => {
      const attendance = attendances.find((a) => a.userId === user.id);

      if (!attendance) {
        return {
          id: user.id,
          user,
          status: 'TIDAK HADIR',
          checkIn: null,
          checkOut: null,
          createdAt: null,
        };
      }

      return {
        ...attendance,
        user,
      };
    });

    return result;
  }

  // =========================
  // STATS
  async getStats() {
    const { start, end } = this.getTodayRange();

    const totalUsers = await this.prisma.user.count({
      where: { role: Role.STUDENT },
    });

    const todayHadir = await this.prisma.attendance.count({
      where: {
        status: this.STATUS.HADIR,
        createdAt: { gte: start, lte: end }, // 🔥 FIX
      },
    });

    const todayTidak = await this.prisma.user.count({
      where: {
        role: Role.STUDENT,
        attendances: {
          none: {
            createdAt: { gte: start, lte: end }, // 🔥 FIX
          },
        },
      },
    });

    return {
      totalUsers,
      todayHadir,
      todayTidak,
    };
  }

  // =========================
  // BELUM ABSEN
  async getNotPresentToday() {
    const { start, end } = this.getTodayRange();

    return this.prisma.user.findMany({
      where: {
        role: Role.STUDENT,
        attendances: {
          none: {
            createdAt: { gte: start, lte: end }, // 🔥 FIX
          },
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });
  }

  // =========================
  // WEEKLY STATS
  async getWeeklyStats(): Promise<{ date: string; hadir: number }[]> {
    const today = new Date();
    const days: { date: string; hadir: number }[] = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);

      const start = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        0,
        0,
        0,
        0,
      );

      const end = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        23,
        59,
        59,
        999,
      );

      const hadir = await this.prisma.attendance.count({
        where: {
          status: this.STATUS.HADIR,
          createdAt: { gte: start, lte: end }, // 🔥 FIX
        },
      });

      days.push({
        date: start.toLocaleDateString('id-ID', {
          weekday: 'short',
        }),
        hadir,
      });
    }

    return days;
  }

  // =========================
  // SUMMARY
  async getSummary(userId: number) {
    const hadir = await this.prisma.attendance.count({
      where: { userId, status: this.STATUS.HADIR },
    });

    const tidak = await this.prisma.attendance.count({
      where: { userId, status: this.STATUS.TIDAK_HADIR },
    });

    return { hadir, tidak };
  }

  // =========================
  // REPORT
  async getReport(userId: number, month: number, year: number) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const attendances = await this.prisma.attendance.findMany({
      where: {
        userId,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    const hadir = attendances.filter(
      (a) => a.status === this.STATUS.HADIR,
    ).length;

    const totalDays = attendances.length;
    const tidak = totalDays - hadir;

    return {
      hadir,
      tidak,
      totalDays,
      data: attendances,
    };
  }
}
