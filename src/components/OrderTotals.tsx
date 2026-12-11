import { useMemo } from "react";
import { formatCurrency } from "../helpers";
import type { OrderItem } from "../types";

type Props = {
  order: OrderItem[];
  tip: number;
  placeOrder: () => void;
};

export const OrderTotals = ({ order, tip, placeOrder }: Props) => {
  const subtotal = useMemo(() => {
    return order.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [order]);
  const tipAmount = useMemo(() => subtotal * tip, [tip, order]);
  const total = useMemo(() => {
    return subtotal + tipAmount;
  }, [order, tip]);
  return (
    <>
      <div className="border-t border-gray-200 py-5">
        <p className="text-xl font-bold">
          Subtotal: {formatCurrency(subtotal)}
        </p>
        {tip && (
          <p className="text-xl font-bold">
            Propina: {formatCurrency(tipAmount)}
          </p>
        )}
        <p className="text-xl font-bold">Total: {formatCurrency(total)}</p>
      </div>

      <button
        className="w-full bg-black p-3 uppercase text-white font-bold mt-10 disabled:opacity-10"
        disabled={total === 0}
        onClick={() => placeOrder()}
      >
        Guardar Orden
      </button>
    </>
  );
};
