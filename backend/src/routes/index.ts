import { Router } from "express";
import { authRouter } from "./auth.routes.js";
import { orderRouter } from "./order.routes.js";
import { paymentRouter } from "./payment.routes.js";

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/orders", orderRouter);
apiRouter.use("/payments", paymentRouter);
