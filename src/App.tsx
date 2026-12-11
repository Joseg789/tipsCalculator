import "./App.css";
import Menu from "./components/Menu";
import Order from "./components/Order";
import { OrderTotals } from "./components/OrderTotals";
import { menuItems } from "./data/db";
import useOrder from "./hooks/useOrder";
import TipPorcentageForm from "./components/TipPorcentageForm";

function App() {
  const { addToOrder, order, removeFromOrder, tip, setTip, placeOrder } =
    useOrder();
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
          <Order order={order} removeFromOrder={removeFromOrder} />
          <TipPorcentageForm setTip={setTip} />
          <OrderTotals order={order} tip={tip} placeOrder={placeOrder} />
        </section>
      </main>
    </>
  );
}

export default App;
