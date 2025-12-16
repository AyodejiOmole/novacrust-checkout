import Checkout from "@/components/Checkout";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans text-slate-900">
      <Checkout />
    </main>
  );
}