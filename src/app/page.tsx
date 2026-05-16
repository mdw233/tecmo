import TecmoGame from "@/components/TecmoGame";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-8 px-6 py-10">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold">Tecmo (Next.js + TypeScript)</h1>
        <p className="text-neutral-400">Vertical slice in progress: arcade movement + retro field.</p>
      </section>

      <TecmoGame />
    </main>
  );
}
