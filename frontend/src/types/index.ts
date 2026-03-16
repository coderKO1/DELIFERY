export type OrderStatus = "PENDING" | "ACCEPTED" | "SHOPPING" | "IN_TRANSIT" | "DELIVERED";

export type DeliveryOrder = {
  id: string;
  status: OrderStatus;
  deliveryAddress: string;
  subtotal: number;
  total: number;
  createdAt: string;
};
