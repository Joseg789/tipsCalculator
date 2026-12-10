import type { MenuItem } from "../types";
type Props = {
  item: MenuItem;
  addToOrder: (item: MenuItem) => void;
};

const Menu = ({ item, addToOrder }: Props) => {
  return (
    <button
      className="w-full text-left p-3 mb-2 bg-teal-200 rounded hover:bg-teal-300 transition-colors flex justify-between"
      onClick={() => addToOrder(item)} //cuando se hace click en el item del menu, se agrega al pedido con cantidad 1
    >
      <p className="font-bold ">{item.name}</p>
      <p className="text-gray-700">${item.price.toFixed(2)}</p>
    </button>
  );
};

export default Menu;
