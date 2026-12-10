import "./App.css";
import Menu from "./components/Menu";
import Order from "./components/Order";
import { menuItems } from "./data/db";
import useOrder from "./hooks/useOrder";

function App() {
  const { addToOrder, order, total, removeFromOrder } = useOrder();
  return (
    <>
      <header className=" bg-teal-400 py-5">
        <h1 className="text-4xl font-bold text-center mt-8">
          Calculadora de Propinas y Consumo
        </h1>
      </header>

      <main className=" max-w-7xl text-2xl grid md:grid-cols-2 gap-10 mx-auto mt-10 py-20">
        <section className=" space-y-3 ">
          <h2 className="text-2xl font-bold mb-4">Menú</h2>
          {menuItems.map((item) => (
            <Menu key={item.id} item={item} addToOrder={addToOrder} />
          ))}
        </section>
        <section className="">
          <h2 className="text-2xl font-bold mb-4">Pedido</h2>
          {order.length === 0 ? (
            <p className="text-gray-500">No hay items en el pedido</p>
          ) : (
            <Order order={order} removeFromOrder={removeFromOrder} />
          )}
        </section>
      </main>
    </>
  );
}

export default App;
