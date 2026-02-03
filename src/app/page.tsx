import DhvaniApp from '@/components/dhvani/DhvaniApp';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <div className="container max-w-2xl mx-auto p-4 py-8">
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-8">Dhvani</h1>
        <DhvaniApp />
      </div>
    </main>
  );
}