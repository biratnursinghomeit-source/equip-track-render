import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

const prisma = new PrismaClient();

async function main() {
  const org = await prisma.organization.upsert({
    where: { code: 'ACME-HQ' },
    update: {},
    create: { name: 'Acme Industrial Corp', code: 'ACME-HQ', address: '100 Enterprise Way' },
  });

  const itDept = await prisma.department.upsert({
    where: { code: 'IT' },
    update: {},
    create: { organizationId: org.id, name: 'IT Infrastructure', code: 'IT' },
  });

  const mfgDept = await prisma.department.upsert({
    where: { code: 'MFG' },
    update: {},
    create: { organizationId: org.id, name: 'Manufacturing', code: 'MFG' },
  });

  const building = await prisma.building.upsert({
    where: { code: 'BLD-A' },
    update: {},
    create: { organizationId: org.id, name: 'Main Headquarters', code: 'BLD-A' },
  });

  const floor1 = await prisma.floor.create({ data: { buildingId: building.id, number: '1' } });
  const loc1 = await prisma.location.create({ data: { floorId: floor1.id, roomNumber: '101', name: 'Server Room' } });

  const superRole = await prisma.role.upsert({
    where: { name: 'SUPER_ADMIN' },
    update: {},
    create: { name: 'SUPER_ADMIN', description: 'Full organization-wide access' },
  });

  const passwordHash = await bcrypt.hash('Admin@2026!', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@acme.local' },
    update: {},
    create: {
      email: 'admin@acme.local',
      fullName: 'System Super Admin',
      passwordHash,
      userRoles: { create: [{ roleId: superRole.id }] },
    },
  });

  const cat = await prisma.equipmentCategory.upsert({
    where: { code: 'NET' },
    update: {},
    create: { name: 'Networking', code: 'NET' },
  });

  const asset = await prisma.equipment.upsert({
    where: { assetId: 'AST-2026-0001' },
    update: {},
    create: {
      assetId: 'AST-2026-0001',
      name: 'Cisco Catalyst 9300 Core Switch',
      categoryId: cat.id,
      brand: 'Cisco',
      model: 'C9300-48P',
      departmentId: itDept.id,
      locationId: loc1.id,
      createdById: admin.id,
      qrCode: { create: { token: crypto.randomBytes(16).toString('hex') } },
    },
  });

  await prisma.breakdownTicket.upsert({
    where: { ticketNumber: 'TKT-2026-0001' },
    update: {},
    create: {
      ticketNumber: 'TKT-2026-0001',
      equipmentId: asset.id,
      departmentId: mfgDept.id,
      reportedById: admin.id,
      problemCategory: 'Network',
      description: 'Sample seeded breakdown ticket.',
      priority: 'HIGH',
      status: 'OPEN',
    },
  });

  console.log('Seed completed: admin@acme.local / Admin@2026!');
}

main().finally(() => prisma.$disconnect());
