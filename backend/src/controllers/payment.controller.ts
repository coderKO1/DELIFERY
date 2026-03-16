import type { Request, Response } from "express";
import Stripe from "stripe";
import { env } from "../config/env.js";
import { prisma } from "../config/prisma.js";

const stripe = env.STRIPE_SECRET_KEY
  ? new Stripe(env.STRIPE_SECRET_KEY, {
      apiVersion: "2024-06-20"
    })
  : null;

export const createPaymentIntent = async (req: Request, res: Response) => {
  if (!stripe) {
    return res.status(501).json({ message: "Stripe not configured" });
  }
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  const { orderId } = req.body;
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) return res.status(404).json({ message: "Order not found" });

  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(order.total * 100),
    currency: "usd",
    metadata: { orderId }
  });

  await prisma.payment.upsert({
    where: { orderId },
    create: {
      orderId,
      userId: req.user.userId,
      amount: order.total,
      stripePaymentIntentId: paymentIntent.id
    },
    update: {
      amount: order.total,
      stripePaymentIntentId: paymentIntent.id
    }
  });

  return res.json({ clientSecret: paymentIntent.client_secret });
};
