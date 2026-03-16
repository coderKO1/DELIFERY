import { Router } from "express";
import {
  acceptOrder,
  createOrder,
  getOrderById,
  listOpenOrders,
  myOrders
} from "../controllers/order.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const orderRouter = Router();

orderRouter.post("/", requireAuth, requireRole("CUSTOMER", "ADMIN"), createOrder);
orderRouter.get("/open", requireAuth, requireRole("COURIER", "ADMIN"), listOpenOrders);
orderRouter.get("/mine", requireAuth, myOrders);
orderRouter.patch("/:id/accept", requireAuth, requireRole("COURIER"), acceptOrder);
orderRouter.get("/:id", requireAuth, getOrderById);
