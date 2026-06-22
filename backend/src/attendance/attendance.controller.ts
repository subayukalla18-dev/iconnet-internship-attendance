import {
  Controller,
  Post,
  Get,
  UseGuards,
  Body,
  Req,
  Query,
  ForbiddenException,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';

import { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { AttendanceService } from './attendance.service';
import { GetUser } from '../auth/get-user.decorator';
import { CheckInDto } from './dto/checkin.dto';
import { CheckoutDto } from './dto/checkout.dto';
import { Role } from '@prisma/client';
import { FileInterceptor } from '@nestjs/platform-express';

// 🔥 TAMBAHAN WAJIB
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('attendance')
export class AttendanceController {
  constructor(private attendanceService: AttendanceService) { }

  // =========================
  // 🔥 HELPER: VALIDASI ADMIN
  // =========================
  private checkAdmin(req: Request) {
    const user = req.user as any;

    if (!user || ![Role.ADMIN, Role.SUPER_ADMIN].includes(user.role)) {
      throw new ForbiddenException('Only admin can access');
    }
  }

  // =========================
  // HELPER IP
  // =========================
  private getClientIP(req: Request): string {
    let ip =
      (req.headers['x-forwarded-for'] as string) ||
      req.socket.remoteAddress ||
      req.ip ||
      '';

    if (ip.includes(',')) {
      ip = ip.split(',')[0].trim();
    }

    if (ip.startsWith('::ffff:')) {
      ip = ip.replace('::ffff:', '');
    }

    return ip;
  }

  // =========================
  // CHECK IN
  // =========================
  @UseGuards(JwtAuthGuard)
  @Post('checkin')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, uniqueName + extname(file.originalname));
        },
      }),
    }),
  )
  async checkIn(
    @GetUser('id') userId: number,
    @Req() req: Request,
    @UploadedFile() file: any,
    @Body() body: CheckInDto,
  ) {
    const ip = this.getClientIP(req);
    const { lat, lng } = body;

    const photoPath = file ? `/uploads/${file.filename}` : null;

    return this.attendanceService.checkIn(userId, lat, lng, ip, photoPath);
  }

  // =========================
  // CHECK OUT
  // =========================
  @UseGuards(JwtAuthGuard)
  @Post('checkout')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, uniqueName + extname(file.originalname));
        },
      }),
    }),
  )
  checkOut(
    @GetUser('id') userId: number,
    @UploadedFile() file: any,
    @Body() body: CheckoutDto,
  ) {
    const photoPath = file ? `/uploads/${file.filename}` : null;

    return this.attendanceService.checkOut(
      userId,
      photoPath,
      body.activity,
      body.reason,
    );
  }

  // =========================
  // TODAY
  // =========================
  @UseGuards(JwtAuthGuard)
  @Get('today')
  getToday(@GetUser('id') userId: number) {
    return this.attendanceService.getToday(userId);
  }

  // =========================
  // HISTORY
  // =========================
  @UseGuards(JwtAuthGuard)
  @Get('history')
  getHistory(@GetUser('id') userId: number) {
    return this.attendanceService.getHistory(userId);
  }

  // =========================
  // SUMMARY
  // =========================
  @UseGuards(JwtAuthGuard)
  @Get('summary')
  getSummary(@GetUser('id') userId: number) {
    return this.attendanceService.getSummary(userId);
  }

  // =========================
  // REPORT
  // =========================
  @UseGuards(JwtAuthGuard)
  @Get('report')
  getReport(
    @GetUser('id') userId: number,
    @Query('month') month: string,
    @Query('year') year: string,
  ) {
    return this.attendanceService.getReport(
      userId,
      Number(month),
      Number(year),
    );
  }

  // =========================
  // 🔥 ADMIN: GET ALL
  // =========================
  @UseGuards(JwtAuthGuard)
  @Get('all')
  getAll(@Req() req: Request) {
    this.checkAdmin(req);
    return this.attendanceService.getAllAttendance();
  }

  // =========================
  // 🔥 NEW: GET BY DATE (INI PENTING BANGET)
  // =========================
  @UseGuards(JwtAuthGuard)
  @Get('by-date')
  getByDate(@Req() req: Request, @Query('date') date: string) {
    this.checkAdmin(req);

    return this.attendanceService.getAttendanceByDate(date);
  }

  // =========================
  // 🔥 ADMIN: STATS
  // =========================
  @UseGuards(JwtAuthGuard)
  @Get('stats')
  getStats(@Req() req: Request) {
    this.checkAdmin(req);
    return this.attendanceService.getStats();
  }

  // =========================
  // 🔥 BELUM ABSEN
  // =========================
  @UseGuards(JwtAuthGuard)
  @Get('not-present')
  getNotPresent(@Req() req: Request) {
    this.checkAdmin(req);
    return this.attendanceService.getNotPresentToday();
  }

  // =========================
  // 🔥 WEEKLY
  // =========================
  @UseGuards(JwtAuthGuard)
  @Get('weekly-stats')
  getWeeklyStats(@Req() req: Request) {
    this.checkAdmin(req);
    return this.attendanceService.getWeeklyStats();
  }
}
