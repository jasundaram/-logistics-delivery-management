import "dotenv/config";
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Clearing existing data...');
  await prisma.notificationLog.deleteMany();
  await prisma.trackingHistoryLog.deleteMany();
  await prisma.order.deleteMany();
  await prisma.rateCard.deleteMany();
  await prisma.coverageArea.deleteMany();
  await prisma.zone.deleteMany();
  await prisma.user.deleteMany();
  await prisma.surchargeConfig.deleteMany();

  console.log('Seeding Users...');
  const defaultPassword = await bcrypt.hash('password', 10);
  
  const users = [
    { id: 'u-admin', email: 'admin@logistics.com', password: defaultPassword, name: 'System Admin', role: 'admin' },
    { id: 'u-cust1', email: 'customer@gmail.com', password: defaultPassword, name: 'Jane Doe', role: 'customer' },
    { id: 'u-cust2', email: 'b2bclient@techcorp.com', password: defaultPassword, name: 'TechCorp Solutions', role: 'customer' },
    { id: 'u-agent1', email: 'agent1@delivery.com', password: defaultPassword, name: 'Alex Carrier', role: 'agent', currentZone: 'Connaught Place', status: 'available', latitude: 28.6139, longitude: 77.2090 },
    { id: 'u-agent2', email: 'agent2@delivery.com', password: defaultPassword, name: 'Bob Dispatch', role: 'agent', currentZone: 'South Extension', status: 'available', latitude: 28.5677, longitude: 77.2201 },
    { id: 'u-agent3', email: 'agent3@delivery.com', password: defaultPassword, name: 'Charlie Express', role: 'agent', currentZone: 'Gurugram', status: 'available', latitude: 28.4595, longitude: 77.0266 },
  ];

  for (const user of users) {
    await prisma.user.create({ data: user });
  }

  console.log('Seeding Zones and Coverage Areas...');
  const zones = [
    { id: 'z-1', name: 'Connaught Place', coverageAreas: ['Connaught Place', 'Paharganj', 'Karol Bagh', 'Barakhamba Road'] },
    { id: 'z-2', name: 'South Extension', coverageAreas: ['South Extension', 'Hauz Khas', 'Lajpat Nagar', 'Greater Kailash'] },
    { id: 'z-3', name: 'Gurugram', coverageAreas: ['Gurugram', 'Cyber City', 'DLF Phase 1', 'Udyog Vihar'] },
  ];

  for (const zone of zones) {
    await prisma.zone.create({
      data: {
        id: zone.id,
        name: zone.name,
        coverageAreas: {
          create: zone.coverageAreas.map(area => ({ name: area }))
        }
      }
    });
  }

  console.log('Seeding Rate Cards...');
  const rateCards = [
    { id: 'r-1', zoneType: 'intra', orderType: 'B2C', baseRate: 50, baseWeightLimit: 2, perKgRate: 10 },
    { id: 'r-2', zoneType: 'intra', orderType: 'B2B', baseRate: 120, baseWeightLimit: 5, perKgRate: 8 },
    { id: 'r-3', zoneType: 'inter', orderType: 'B2C', baseRate: 100, baseWeightLimit: 2, perKgRate: 15 },
    { id: 'r-4', zoneType: 'inter', orderType: 'B2B', baseRate: 250, baseWeightLimit: 5, perKgRate: 12 },
  ];

  for (const rc of rateCards) {
    await prisma.rateCard.create({ data: rc });
  }

  console.log('Seeding Surcharge Config...');
  await prisma.surchargeConfig.create({
    data: {
      codSurchargeB2B: 50,
      codSurchargeB2C: 20
    }
  });

  console.log('Database seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
