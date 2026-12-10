import type { OrderItem } from "../types";

type Props = {
  order: OrderItem[];
};

const Order = ({ order }: Props) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Consumo</h2>
      {order.length === 0 ? (
        <p className="text-gray-500 text-center">No hay items en el pedido</p>
      ) : (
        <ul>
          {order.map((item) => (
            <li key={item.id} className="mb-2">
              {item.name} - ${item.price.toFixed(2)} x {item.quantity} = $
              {(item.price * item.quantity).toFixed(2)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Order;
