import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { PrismaClient } from '@prisma/client';
import { NotificationService } from './src/services/NotificationService';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-for-dev';const prisma = new PrismaClient();

// Simulated SMS/Email sender
async function sendSimulatedNotification(orderId: string, type: string, recipient: string, message: string) {
  const newNotif = await prisma.notificationLog.create({
    data: {
      orderId,
      type,
      recipient,
      message,
    }
  });
  console.log(`[SIMULATED ${type}] To: ${recipient} | Msg: ${message}`);
}

// Notify customer at every step
async function notifyCustomerOfStatusChange(order: any, originalStatus: string) {
  const customerEmail = order.customerEmail || 'customer@example.com';
  const recipientLabel = order.customerName;
  
  const emailMsg = `Hello ${recipientLabel}, your package from ${order.pickupAddress} to ${order.dropAddress} (ID: ${order.id}) status has updated from "${originalStatus}" to "${order.status}". Track details in your app portal.`;
  const smsMsg = `Delivery Msg: Order ${order.id} is now [${order.status}]. Track live here!`;
  
  await sendSimulatedNotification(order.id, 'Email', customerEmail, emailMsg);
  await sendSimulatedNotification(order.id, 'SMS', customerEmail, smsMsg);
  
  // Trigger Production Notification Service
  NotificationService.sendEmail(customerEmail, `Order Status Update: ${order.id}`, emailMsg);
  NotificationService.sendSMS(order.customerPhone || '+919876543210', smsMsg);
}

// Zone detection logic
function detectZone(area: string, zones: any[]): string {
  const normalizedArea = area.trim().toLowerCase();
  for (const zone of zones) {
    const match = zone.coverageAreas.some((cov: any) => cov.name.toLowerCase() === normalizedArea || normalizedArea.includes(cov.name.toLowerCase()));
    if (match) {
      return zone.name;
    }
  }
  for (const zone of zones) {
    if (normalizedArea.includes(zone.name.toLowerCase())) {
      return zone.name;
    }
  }
  return 'Unknown Zone';
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // JWT Middleware
  const authenticateToken = (req: Request, res: Response, next: express.NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) return res.status(401).json({ error: 'Access Denied: No token provided' });

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.status(403).json({ error: 'Invalid or expired token' });
      (req as any).user = user;
      next();
    });
  };

  // 1. Auth Login
  app.post('/api/auth/login', async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const user = await prisma.user.findFirst({
      where: {
        email: { equals: email }
      }
    });
    
    let finalUser = user;
    if (!finalUser) {
      const allUsers = await prisma.user.findMany();
      finalUser = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
    }

    if (!finalUser) {
      res.status(401).json({ error: 'User not found. Try admin@logistics.com, customer@gmail.com, or agent1@delivery.com' });
      return;
    }

    const validPassword = await bcrypt.compare(password, finalUser.password);
    if (!validPassword) {
      res.status(401).json({ error: 'Invalid password' });
      return;
    }

    const token = jwt.sign({ id: finalUser.id, role: finalUser.role }, JWT_SECRET, { expiresIn: '24h' });
    
    // Omit password from response
    const { password: _, ...userWithoutPassword } = finalUser;
    res.json({ user: userWithoutPassword, token });
  });

  // 1.5. Auth Me
  app.get('/api/auth/me', authenticateToken, async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  });

  // 2. Auth Register
  app.post('/api/auth/register', async (req: Request, res: Response) => {
    const { email, name, role, password } = req.body;
    if (!email || !name || !role || !password) {
      res.status(400).json({ error: 'Missing required registration parameters.' });
      return;
    }
    
    const existing = await prisma.user.findFirst({ where: { email } });
    if (existing) {
      res.status(400).json({ error: 'User with this email already exists.' });
      return;
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role,
        status: role === 'agent' ? 'available' : null,
        currentZone: role === 'agent' ? 'Downtown' : null
      }
    });
    
    const token = jwt.sign({ id: newUser.id, role: newUser.role }, JWT_SECRET, { expiresIn: '24h' });
    
    const { password: _, ...userWithoutPassword } = newUser;
    res.json({ user: userWithoutPassword, token });
  });

  // 3. Get all users
  app.get('/api/users', authenticateToken, async (req: Request, res: Response) => {
    const users = await prisma.user.findMany();
    const safeUsers = users.map(u => {
      const { password, ...safeUser } = u;
      return safeUser;
    });
    res.json(safeUsers);
  });

  // 4. Get all zones
  app.get('/api/zones', authenticateToken, async (req: Request, res: Response) => {
    const zones = await prisma.zone.findMany({ include: { coverageAreas: true } });
    const formattedZones = zones.map(z => ({
      ...z,
      coverageAreas: z.coverageAreas.map(c => c.name)
    }));
    res.json(formattedZones);
  });

  // 5. Create or Update Zone
  app.post('/api/zones', authenticateToken, async (req: Request, res: Response) => {
    const { id, name, coverageAreas } = req.body;
    if (!name || !Array.isArray(coverageAreas)) {
      res.status(400).json({ error: 'Missing zone name or coverageAreas array.' });
      return;
    }
    
    if (id) {
      await prisma.zone.update({
        where: { id },
        data: {
          name,
          coverageAreas: {
            deleteMany: {},
            create: coverageAreas.map((area: string) => ({ name: area }))
          }
        }
      });
    } else {
      await prisma.zone.create({
        data: {
          name,
          coverageAreas: {
            create: coverageAreas.map((area: string) => ({ name: area }))
          }
        }
      });
    }
    
    const zones = await prisma.zone.findMany({ include: { coverageAreas: true } });
    const formattedZones = zones.map(z => ({
      ...z,
      coverageAreas: z.coverageAreas.map(c => c.name)
    }));
    res.json(formattedZones);
  });

  // Delete Zone
  app.delete('/api/zones/:id', authenticateToken, async (req: Request, res: Response) => {
    await prisma.zone.delete({ where: { id: req.params.id } });
    const zones = await prisma.zone.findMany({ include: { coverageAreas: true } });
    const formattedZones = zones.map(z => ({
      ...z,
      coverageAreas: z.coverageAreas.map(c => c.name)
    }));
    res.json({ success: true, zones: formattedZones });
  });

  // 6. Get rate configurations
  app.get('/api/rates', authenticateToken, async (req: Request, res: Response) => {
    const rateCards = await prisma.rateCard.findMany();
    const surchargeConfig = await prisma.surchargeConfig.findFirst();
    res.json({ rateCards, surchargeConfig });
  });

  // 7. Update Rate Configurations
  app.post('/api/rates', authenticateToken, async (req: Request, res: Response) => {
    const { rateCards, surchargeConfig } = req.body;
    
    if (rateCards && Array.isArray(rateCards)) {
      await prisma.rateCard.deleteMany();
      for (const rc of rateCards) {
        await prisma.rateCard.create({ data: { ...rc, id: undefined } });
      }
    }
    if (surchargeConfig) {
      const existing = await prisma.surchargeConfig.findFirst();
      if (existing) {
        await prisma.surchargeConfig.update({
          where: { id: existing.id },
          data: {
            codSurchargeB2B: surchargeConfig.codSurchargeB2B,
            codSurchargeB2C: surchargeConfig.codSurchargeB2C
          }
        });
      } else {
        await prisma.surchargeConfig.create({
          data: {
            codSurchargeB2B: surchargeConfig.codSurchargeB2B,
            codSurchargeB2C: surchargeConfig.codSurchargeB2C
          }
        });
      }
    }
    
    const updatedRates = await prisma.rateCard.findMany();
    const updatedSurcharge = await prisma.surchargeConfig.findFirst();
    res.json({
      rateCards: updatedRates,
      surchargeConfig: updatedSurcharge
    });
  });

  // 8. Order Charge Calculation API
  app.post('/api/orders/calculate', authenticateToken, async (req: Request, res: Response) => {
    const { pickupArea, dropArea, length, width, height, actualWeight, orderType, paymentType } = req.body;
    
    if (!pickupArea || !dropArea || !length || !width || !height || !actualWeight || !orderType || !paymentType) {
      res.status(400).json({ error: 'Missing calculation parameters.' });
      return;
    }
    
    const zones = await prisma.zone.findMany({ include: { coverageAreas: true } });
    const pZone = detectZone(pickupArea, zones);
    const dZone = detectZone(dropArea, zones);
    
    const isIntra = (pZone === dZone && pZone !== 'Unknown Zone');
    const zoneType = isIntra ? 'intra' : 'inter';
    
    const volWeight = parseFloat(((length * width * height) / 5000).toFixed(2));
    const chargeableWeight = Math.max(actualWeight, volWeight);
    
    const rateCard = await prisma.rateCard.findFirst({
      where: { zoneType, orderType }
    });
    
    if (!rateCard) {
      res.status(404).json({ error: `No rate card configured for ${zoneType} zone type with order type ${orderType}.` });
      return;
    }
    
    const baseWeightLimit = rateCard.baseWeightLimit;
    const extraWeight = Math.max(0, chargeableWeight - baseWeightLimit);
    const weightSurplusCharge = parseFloat((extraWeight * rateCard.perKgRate).toFixed(2));
    
    let codSurcharge = 0;
    if (paymentType === 'COD') {
      const config = await prisma.surchargeConfig.findFirst();
      if (config) {
        codSurcharge = orderType === 'B2B' ? config.codSurchargeB2B : config.codSurchargeB2C;
      }
    }
    
    const totalCharge = parseFloat((rateCard.baseRate + weightSurplusCharge + codSurcharge).toFixed(2));
    
    res.json({
      pickupZone: pZone,
      dropZone: dZone,
      volumetricWeight: volWeight,
      chargeableWeight,
      baseRate: rateCard.baseRate,
      weightSurplusCharge,
      codSurcharge,
      totalCharge,
      isZoneDetected: pZone !== 'Unknown Zone' && dZone !== 'Unknown Zone'
    });
  });

  // 9. Create Order
  app.post('/api/orders', authenticateToken, async (req: Request, res: Response) => {
    const {
      customerId, customerName, customerEmail, pickupAddress, pickupArea,
      dropAddress, dropArea, length, width, height, actualWeight,
      orderType, paymentType, actorName, actorRole
    } = req.body;
    
    if (!customerId || !pickupAddress || !pickupArea || !dropAddress || !dropArea || !length || !width || !height || !actualWeight || !orderType || !paymentType) {
      res.status(400).json({ error: 'Missing required order placement fields.' });
      return;
    }
    
    const zones = await prisma.zone.findMany({ include: { coverageAreas: true } });
    const pZone = detectZone(pickupArea, zones);
    const dZone = detectZone(dropArea, zones);
    const isIntra = (pZone === dZone && pZone !== 'Unknown Zone');
    const zoneType = isIntra ? 'intra' : 'inter';
    
    const volWeight = parseFloat(((length * width * height) / 5000).toFixed(2));
    const chargeableWeight = Math.max(actualWeight, volWeight);
    
    const rateCard = await prisma.rateCard.findFirst({ where: { zoneType, orderType } });
    if (!rateCard) {
      res.status(404).json({ error: 'No suitable rate card found to calculate order cost.' });
      return;
    }
    
    const baseWeightLimit = rateCard.baseWeightLimit;
    const extraWeight = Math.max(0, chargeableWeight - baseWeightLimit);
    const weightSurplusCharge = parseFloat((extraWeight * rateCard.perKgRate).toFixed(2));
    
    let codSurcharge = 0;
    if (paymentType === 'COD') {
      const config = await prisma.surchargeConfig.findFirst();
      if (config) {
        codSurcharge = orderType === 'B2B' ? config.codSurchargeB2B : config.codSurchargeB2C;
      }
    }
    
    const totalCharge = parseFloat((rateCard.baseRate + weightSurplusCharge + codSurcharge).toFixed(2));
    
    let creatorUser = await prisma.user.findUnique({ where: { id: customerId } });
    const finalName = creatorUser ? creatorUser.name : customerName;
    const finalEmail = creatorUser ? creatorUser.email : (customerEmail || '');
    
    const newOrder = await prisma.order.create({
      data: {
        id: `ORD-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 90 + 10)}`,
        awb: `AWB-${Date.now().toString().slice(-8)}`,
        lrn: `LRN-${Math.floor(10000000 + Math.random() * 90000000)}`,
        customerId,
        customerName: finalName,
        customerEmail: finalEmail,
        customerPhone: req.body.customerPhone || null,
        pickupAddress,
        pickupArea,
        pickupZone: pZone,
        dropAddress,
        dropArea,
        dropZone: dZone,
        length: Number(length),
        width: Number(width),
        height: Number(height),
        actualWeight: Number(actualWeight),
        volumetricWeight: volWeight,
        chargeableWeight,
        orderType,
        paymentType,
        baseRate: rateCard.baseRate,
        weightSurplusCharge,
        codSurcharge,
        totalCharge,
        status: 'Created',
        paymentStatus: paymentType.toLowerCase() === 'prepaid' ? 'pending' : 'not_applicable',
        dropLatitude: 28.6139 + (Math.random() * 0.05 - 0.025),
        dropLongitude: 77.2090 + (Math.random() * 0.05 - 0.025),
        rescheduleCount: 0,
        trackingHistory: {
          create: [{
            status: 'Created',
            actor: actorName || finalName,
            actorRole: actorRole || 'customer',
            comment: 'Order placed in system.'
          }]
        }
      },
      include: { trackingHistory: true, notifications: true }
    });
    
    await sendSimulatedNotification(newOrder.id, 'Email', newOrder.customerEmail, `Your order ${newOrder.id} has been created successfully. Total Charge: $${newOrder.totalCharge}.`);
    await sendSimulatedNotification(newOrder.id, 'SMS', newOrder.customerEmail, `Order ${newOrder.id} created! Cost: $${newOrder.totalCharge}. Track at portal.`);
    
    // Trigger Production Notification Service
    NotificationService.sendEmail(newOrder.customerEmail, `Order Created: ${newOrder.id}`, `Your order ${newOrder.id} has been created. Total: $${newOrder.totalCharge}`);
    NotificationService.sendSMS(newOrder.customerPhone || '+919876543210', `LogiCore: Order ${newOrder.id} created!`);

    // Fetch it again to include the notifications just created
    const createdOrder = await prisma.order.findUnique({ where: { id: newOrder.id }, include: { trackingHistory: true, notifications: true } });
    res.json(createdOrder);
  });

  // 10. Get Orders
  app.get('/api/orders', authenticateToken, async (req: Request, res: Response) => {
    const { role, userId } = req.query;
    
    let filter = {};
    if (role === 'customer' && userId) {
      filter = { customerId: userId };
    } else if (role === 'agent' && userId) {
      filter = { agentId: userId };
    }
    
    const orders = await prisma.order.findMany({
      where: filter,
      include: { trackingHistory: { orderBy: { timestamp: 'desc' } }, notifications: { orderBy: { timestamp: 'desc' } } },
      orderBy: { createdAt: 'desc' }
    });
    
    res.json(orders);
  });

  // 11. Assign Agent
  app.post('/api/orders/:id/assign', authenticateToken, async (req: Request, res: Response) => {
    const { id } = req.params;
    const { agentId, mode } = req.body;
    
    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    
    let assignedAgent;
    if (mode === 'manual' && agentId) {
      assignedAgent = await prisma.user.findFirst({ where: { id: agentId, role: 'agent' } });
    } else if (mode === 'auto') {
      const availableAgents = await prisma.user.findMany({ where: { role: 'agent', status: 'available' } });
      if (availableAgents.length > 0) {
        assignedAgent = availableAgents.find(u => u.currentZone === order.pickupZone) || availableAgents[0];
      }
    }
    
    if (!assignedAgent) {
      res.status(400).json({ error: 'No available agents found for assignment at this time.' });
      return;
    }
    
    const prevStatus = order.status;
    
    await prisma.user.update({
      where: { id: assignedAgent.id },
      data: { status: 'busy' }
    });
    
    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        agentId: assignedAgent.id,
        agentName: assignedAgent.name,
        status: 'Assigned',
        trackingHistory: {
          create: [{
            status: 'Assigned',
            actor: 'System Admin',
            actorRole: 'admin',
            comment: `Agent ${assignedAgent.name} assigned intelligently via ${mode} mode.`
          }]
        }
      },
      include: { trackingHistory: { orderBy: { timestamp: 'desc' } }, notifications: { orderBy: { timestamp: 'desc' } } }
    });
    
    await notifyCustomerOfStatusChange(updatedOrder, prevStatus);
    
    const finalOrder = await prisma.order.findUnique({ where: { id }, include: { trackingHistory: { orderBy: { timestamp: 'desc' } }, notifications: { orderBy: { timestamp: 'desc' } } } });
    res.json(finalOrder);
  });

  // 12.5 Process Payment (Mock Stripe Endpoint)
  app.post('/api/orders/:id/pay', authenticateToken, async (req: Request, res: Response) => {
    const { id } = req.params;
    
    const updated = await prisma.order.update({
      where: { id },
      data: { paymentStatus: 'paid' }
    });

    await prisma.trackingHistoryLog.create({
      data: {
        orderId: id,
        status: 'payment_received',
        actor: 'Stripe Gateway (Mock)',
        actorRole: 'system',
        comment: 'Online payment processed successfully via Stripe.'
      }
    });
    
    res.json(updated);
  });

  // 12. Update Order Status
  app.post('/api/orders/:id/status', authenticateToken, async (req: Request, res: Response) => {
    const { id } = req.params;
    const { status, comment, actorName, actorRole } = req.body;
    
    if (!status) {
      res.status(400).json({ error: 'Status is required.' });
      return;
    }
    
    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    
    const prevStatus = order.status;
    
    if ((status === 'Delivered' || status === 'Failed') && order.agentId) {
      await prisma.user.update({
        where: { id: order.agentId },
        data: { status: 'available' }
      });
    }
    
    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        status,
        trackingHistory: {
          create: [{
            status,
            actor: actorName || 'System',
            actorRole: actorRole || 'agent',
            comment: comment || `Status updated to ${status}`
          }]
        }
      }
    });
    
    await notifyCustomerOfStatusChange(updatedOrder, prevStatus);
    
    const finalOrder = await prisma.order.findUnique({ where: { id }, include: { trackingHistory: { orderBy: { timestamp: 'desc' } }, notifications: { orderBy: { timestamp: 'desc' } } } });
    res.json(finalOrder);
  });

  // 13. Reschedule Delivery
  app.post('/api/orders/:id/reschedule', authenticateToken, async (req: Request, res: Response) => {
    const { id } = req.params;
    const { newDate, comments } = req.body;
    
    if (!newDate) {
      res.status(400).json({ error: 'Reschedule date is required.' });
      return;
    }
    
    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    
    if (order.status !== 'Failed') {
      res.status(400).json({ error: 'Only failed deliveries can be rescheduled.' });
      return;
    }
    
    const prevStatus = order.status;
    const oldAgentId = order.agentId;
    
    await prisma.order.update({
      where: { id },
      data: {
        rescheduleDate: newDate,
        rescheduleCount: { increment: 1 },
        agentId: null,
        agentName: null,
        status: 'Created',
        trackingHistory: {
          create: [{
            status: 'Created',
            actor: order.customerName,
            actorRole: 'customer',
            comment: `Delivery rescheduled to ${newDate}. Notes: ${comments || 'None'}. Previous agent unassigned for reassignment.`
          }]
        }
      }
    });
    
    // Auto assign new agent
    const availableAgents = await prisma.user.findMany({ where: { role: 'agent', status: 'available' } });
    const agentsOtherThanOld = availableAgents.filter(u => u.id !== oldAgentId);
    let assignedAgent = agentsOtherThanOld.find(u => u.currentZone === order.pickupZone);
    if (!assignedAgent && agentsOtherThanOld.length > 0) {
      assignedAgent = agentsOtherThanOld[0];
    }
    
    if (assignedAgent) {
      await prisma.user.update({
        where: { id: assignedAgent.id },
        data: { status: 'busy' }
      });
      await prisma.order.update({
        where: { id },
        data: {
          agentId: assignedAgent.id,
          agentName: assignedAgent.name,
          status: 'Assigned',
          trackingHistory: {
            create: [{
              status: 'Assigned',
              actor: 'System Auto-Assigner',
              actorRole: 'admin',
              comment: `Agent ${assignedAgent.name} reassigned intelligently for the rescheduled delivery.`
            }]
          }
        }
      });
    }
    
    const updatedOrder = await prisma.order.findUnique({ where: { id }, include: { trackingHistory: { orderBy: { timestamp: 'desc' } }, notifications: { orderBy: { timestamp: 'desc' } } } });
    await notifyCustomerOfStatusChange(updatedOrder, prevStatus);
    
    const finalOrder = await prisma.order.findUnique({ where: { id }, include: { trackingHistory: { orderBy: { timestamp: 'desc' } }, notifications: { orderBy: { timestamp: 'desc' } } } });
    res.json(finalOrder);
  });

  // 14. Get Notifications
  app.get('/api/notifications', authenticateToken, async (req: Request, res: Response) => {
    const notifications = await prisma.notificationLog.findMany({ orderBy: { timestamp: 'desc' } });
    res.json(notifications);
  });

  // 15. Intelligent Logistics Copilot Proxy
  app.post('/api/dispatch-assistant/chat', authenticateToken, async (req: Request, res: Response) => {
    const { messages, systemInstruction, model } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: 'Missing or invalid messages array.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({ error: 'System credentials are not fully configured on the server. Please add secure keys via settings.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'SwiftDispatch-Core-Server',
          }
        }
      });

      const contents = messages.map((m: any) => ({
        role: m.role === 'ai' ? 'model' : m.role,
        parts: [{ text: m.text || '' }]
      }));

      const response = await ai.models.generateContent({
        model: model || 'gemini-3.5-flash',
        contents,
        config: {
          systemInstruction: systemInstruction || 'You are an elite, helpful logistics assistant for SwiftDispatch.'
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Error in Dispatch Copilot engine:', error);
      res.status(500).json({ error: error.message || 'An error occurred during request processing.' });
    }
  });

  // Serve static UI assets
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
