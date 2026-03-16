import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

export const createOrder = async (req: Request, res: Response) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  const { storeId, deliveryAddress, note, scheduledFor, shoppingListPhoto, items } = req.body;

  const subtotal = (items ?? []).reduce((acc: number, item: { quantity: number; unitPrice?: number }) => {
    return acc + item.quantity * (item.unitPrice ?? 0);
  }, 0);

  const deliveryFee = 6;
  const serviceFee = Math.round(subtotal * 0.06 * 100) / 100;

  const order = await prisma.order.create({
    data: {
      customerId: req.user.userId,
      storeId,
      deliveryAddress,
      note,
      scheduledFor: scheduledFor ? new Date(scheduledFor) : null,
      shoppingListPhoto,
      subtotal,
      deliveryFee,
      serviceFee,
      total: subtotal + deliveryFee + serviceFee,
      items: {
        create: (items ?? []).map((item: { name: string; quantity: number; unit?: string; unitPrice?: number; note?: string }) => ({
          name: item.name,
          quantity: item.quantity,
          unit: item.unit,
          unitPrice: item.unitPrice,
          note: item.note
        }))
      }
    },
    include: {
      items: true,
      store: true
    }
  });

  return res.status(201).json(order);
};

export const listOpenOrders = async (_req: Request, res: Response) => {
  const orders = await prisma.order.findMany({
    where: {
      status: "PENDING",
      courierId: null
    },
    include: { customer: true, store: true, items: true },
    orderBy: { createdAt: "desc" }
  });

  return res.json(orders);
};

export const acceptOrder = async (req: Request, res: Response) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  const order = await prisma.order.update({
    where: { id: req.params.id },
    data: {
      courierId: req.user.userId,
      status: "ACCEPTED"
    }
  });

  return res.json(order);
};

export const myOrders = async (req: Request, res: Response) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  const where = req.user.role === "COURIER" ? { courierId: req.user.userId } : { customerId: req.user.userId };
  const orders = await prisma.order.findMany({
    where,
    include: { items: true, payment: true, store: true },
    orderBy: { createdAt: "desc" }
  });

  return res.json(orders);
};

export const getOrderById = async (req: Request, res: Response) => {
  const order = await prisma.order.findUnique({
    where: { id: req.params.id },
    include: {
      customer: true,
      courier: true,
      items: true,
      store: true,
      payment: true,
      reviews: true
    }
  });

  if (!order) return res.status(404).json({ message: "Order not found" });
  return res.json(order);
};
