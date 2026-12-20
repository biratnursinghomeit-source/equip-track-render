import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ok', service: 'equiptrack-api' });
  } catch (err: any) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

app.get('/api/dashboard/summary', async (_req, res) => {
  const [totalEquipment, operational, underRepair, pendingTickets] = await Promise.all([
    prisma.equipment.count({ where: { isActive: true } }),
    prisma.equipment.count({ where: { operationalStatus: 'OPERATIONAL' } }),
    prisma.equipment.count({ where: { operationalStatus: 'UNDER_REPAIR' } }),
    prisma.breakdownTicket.count({ where: { status: { in: ['OPEN', 'ASSIGNED', 'IN_PROGRESS'] } } }),
  ]);

  res.json({
    kpis: {
      totalEquipment,
      operational,
      underRepair,
      pendingTickets,
      maintenanceDue: 0,
      overdueMaintenance: 0,
    },
  });
});

app.listen(PORT, () => {
  console.log(`EquipTrack API running on port ${PORT}`);
});
