import { Router } from "express";
import { createPaymentIntent } from "../controllers/payment.controller.js";
import { requireAuth } from "../middleware/auth.js";

export const paymentRouter = Router();

paymentRouter.post("/create-intent", requireAuth, createPaymentIntent);
