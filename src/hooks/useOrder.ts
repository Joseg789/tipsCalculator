import { useMemo, useState } from "react";
import type { MenuItem, OrderItem } from "../types";
import Order from "../components/Order";

export default function useOrder() {
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [total, setTotal] = useState(0);
  const [tip, setTip] = useState(0);

  const addToOrder = (item: MenuItem) => {
    const newOrderItem: OrderItem = { ...item, quantity: 1 }; // Creamos un nuevo objeto OrderItem con cantidad 1

    const existingItem = order.find((orderItem) => orderItem.id === item.id); // Verificamos si el item ya existe en el pedido
    if (existingItem) {
      // Si el item ya existe en el pedido, incrementamos la cantidad
      const updatedOrder = order.map(
        (orderItem) =>
          orderItem.id === item.id
            ? { ...orderItem, quantity: orderItem.quantity + 1 }
            : orderItem, //retornamos el item sin cambios si no coincide con el id del item que estamos agregando
      );
      setOrder(updatedOrder); // Actualizamos el estado del pedido con la nueva cantidad
    } else {
      // Si el item no existe en el pedido, lo agregamos
      setOrder([...order, newOrderItem]);
    }
  };

  const removeFromOrder = (itemId: number) => {
    const updatedOrder = order.filter((orderItem) => orderItem.id !== itemId);

    setOrder(updatedOrder);
  };
  const calculateTotal = () => {
    const total = order.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );
    setTotal(total);
  };

  const placeOrder = () => {
    localStorage.setItem("order_tips_calculator", JSON.stringify(order));
  };
  return {
    addToOrder,
    removeFromOrder,
    calculateTotal,
    order,
    total,
    tip,
    setTip,
    placeOrder,
  };
}
