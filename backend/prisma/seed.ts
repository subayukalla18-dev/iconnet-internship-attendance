import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // ======================
  // 🔥 RESET DATA
  // ======================
  await prisma.attendance.deleteMany();
  await prisma.user.deleteMany();

  console.log('Database cleared');

  // ======================
  // 🔐 HASH PASSWORD
  // ======================
  const hashedPassword = await bcrypt.hash('123456', 10);

  // ======================
  // 👑 SUPER ADMIN
  // ======================
  await prisma.user.create({
    data: {
      name: 'Super Admin',
      email: 'superadmin@iconnet.com',
      password: hashedPassword,
      role: Role.SUPER_ADMIN,
    },
  });

  // ======================
  // 🛠 ADMIN
  // ======================
  await prisma.user.create({
    data: {
      name: 'Admin',
      email: 'admin@iconnet.com',
      password: hashedPassword,
      role: Role.ADMIN,
    },
  });

  // ======================
  // 🎓 STUDENTS
  // ======================
  await prisma.user.createMany({
    data: [
      {
        name: 'imam',
        email: 'imam@gmail.com',
        password: hashedPassword,
        role: Role.STUDENT,
        npm: '221001001',
        university: 'Universitas Indonesia',
      },
      {
        name: 'resda',
        email: 'resda@gmail.com',
        password: hashedPassword,
        role: Role.STUDENT,
        npm: '221001002',
        university: 'Universitas Gadjah Mada',
      },
      {
        name: 'radit',
        email: 'radit@gmail.com',
        password: hashedPassword,
        role: Role.STUDENT,
        npm: '221001003',
        university: 'Institut Teknologi Bandung',
      },
      {
        name: 'maulana',
        email: 'maulana@gmail.com',
        password: hashedPassword,
        role: Role.STUDENT,
        npm: '221001004',
        university: 'Universitas Brawijaya',
      },
    ],
  });

  console.log('Users created');

  // ======================
  // 🔥 GET STUDENTS
  // ======================
  const students = await prisma.user.findMany({
    where: { role: Role.STUDENT },
  });

  const today = new Date();
  today.setHours(today.getHours() + 7);

  // ======================
  // 📊 ATTENDANCE 7 HARI
  // ======================
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    for (const user of students) {
      const hadir = Math.random() > 0.3;

      if (hadir) {
        await prisma.attendance.create({
          data: {
            userId: user.id,
            createdAt: date,
            checkIn: date,
            checkOut: new Date(date.getTime() + 2 * 60 * 60 * 1000),
            status: 'HADIR',
          },
        });
      }
    }
  }

  console.log('Attendance created ✅');
}

main()
  .catch((e) => {
    console.error('SEED ERROR:', e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
