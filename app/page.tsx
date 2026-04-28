import { PizzaForm } from "./components/PizzaForm";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-yellow-200 font-mono text-black dark:bg-yellow-200">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-yellow-200 dark:bg-yellow-200 sm:items-start">
        <PizzaForm />
      </main>
    </div>
  );
}
