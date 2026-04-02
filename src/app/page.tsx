import TransactionList from "@/components/TransactionList";
import AddTransaction from "@/components/AddTransaction";

export default function Home() {
  return (
    <div>
      <main>
        <h1 className="text-3xl font-bold text-center mb-8">Мой Трекер Финансов</h1>
        <TransactionList />
        <AddTransaction />
      </main>
    </div>
  );
}
