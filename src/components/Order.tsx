import { formatCurrency } from "../helpers";
import type { OrderItem } from "../types";

type Props = {
  order: OrderItem[];
  removeFromOrder: (itemId: number) => void;
};

const Order = ({ order, removeFromOrder }: Props) => {
  return (
    <div className="   ">
      {order.length === 0 ? (
        <p className="text-gray-500 text-center">No hay items en el pedido</p>
      ) : (
        <div className="space-y-2 ">
          {order.map((item) => (
            <div
              key={item.id}
              className="flex justify-between border-t border-gray-200 py-5 last-of-type:border-b items-center"
            >
              <div>
                <p className="font-bold">{item.name}</p>
                <p className=" font-black">
                  x {item.quantity} ={" "}
                  {formatCurrency(item.price * item.quantity)}
                </p>
              </div>
              <button
                className="bg-red-500 h-8 w-8 text-white px-2 rounded-full hover:bg-red-600 transition-colors"
                onClick={() => removeFromOrder(item.id)}
              >
                X
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Order;
