import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderStatus = "en_attente" | "confirmee" | "preparation" | "servi" | "cloture";

export interface OrderLineItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export interface TableOrder {
  id: string;
  tableId: string;
  guestName: string;
  items: OrderLineItem[];
  total: number;
  timestamp: number;
  status: OrderStatus;
  read: boolean;
}

interface OrdersState {
  orders: TableOrder[];
  add: (o: Omit<TableOrder, "id" | "timestamp" | "status" | "read">) => TableOrder;
  setStatus: (id: string, status: OrderStatus) => void;
  markRead: (id: string) => void;
  remove: (id: string) => void;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      add: (o) => {
        const order: TableOrder = {
          ...o,
          id: `O-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          timestamp: Date.now(),
          status: "en_attente",
          read: false,
        };
        set((s) => ({ orders: [order, ...s.orders] }));
        return order;
      },
      setStatus: (id, status) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        })),
      markRead: (id) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === id ? { ...o, read: true } : o)),
        })),
      remove: (id) => set((s) => ({ orders: s.orders.filter((o) => o.id !== id) })),
    }),
    { name: "lpe-orders" },
  ),
);
