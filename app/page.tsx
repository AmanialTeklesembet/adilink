"use client";

export default function Home() {
  return (
    <main>
      <section
        className="relative min-h-screen bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center text-white">
          <h1 className="mb-4 text-5xl font-bold md:text-7xl">
            AdiLink – Adi Naamen Community
          </h1>

          <p className="mb-8 max-w-2xl text-xl">
            Connecting people from Adi Naamen worldwide.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <button className="rounded-full bg-[#A65A3A] px-8 py-4 font-semibold text-white transition hover:opacity-90">
              Join Community
            </button>

            <button className="rounded-full border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black">
              Sign In
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}