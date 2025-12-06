"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen w-screen overflow-hidden">
      {/* ARKA PLAN RESMİ */}
      <img
        src="/duckcasino-banner-b2.png"
        alt="DuckCasino gangster ducks"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Hafif gradient – resmi çok karartmıyor, sadece yazıyı okunur yapıyor */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/5 to-black/55" />

      {/* NAVBAR */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 md:px-10">
        <div className="text-2xl font-extrabold tracking-wide text-yellow-300 drop-shadow-[0_0_12px_rgba(0,0,0,0.9)]">
          DuckCasino
        </div>

        <nav className="flex items-center gap-3 md:gap-4">
          <Link
            href="/auth/login"
            className="rounded-full bg-yellow-400 px-5 py-2 text-sm font-semibold text-black shadow-md transition hover:bg-yellow-300 hover:shadow-lg"
          >
            Login
          </Link>
          <Link
            href="/auth/signup"
            className="rounded-full bg-white/95 px-5 py-2 text-sm font-semibold text-purple-700 shadow-md transition hover:bg-white hover:shadow-lg"
          >
            Sign Up
          </Link>
        </nav>
      </header>

      {/* ORTA KISIM – HERO YAZILAR + BUTONLAR */}
      <main className="relative z-10 flex h-[calc(100vh-80px)] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-extrabold text-white drop-shadow-[0_0_25px_rgba(0,0,0,0.9)] md:text-5xl">
          Play. Win. <span className="text-yellow-300">Quack.</span>
        </h1>

        <p className="mt-4 max-w-xl text-sm text-white/90 drop-shadow-[0_0_12px_rgba(0,0,0,0.9)] md:text-lg">
          Spin the reels, collect the coins and join the most gangster ducks in
          town. Slots, coins and pure duck chaos!
        </p>

        <div className="mt-6 flex flex-col items-center gap-3 md:flex-row">
          <Link
            href="/auth/signup"
            className="rounded-full bg-yellow-400 px-8 py-3 text-sm font-bold text-black shadow-lg transition hover:bg-yellow-300 md:text-base"
          >
            Play Now
          </Link>
          <Link
            href="/auth/login"
            className="rounded-full border border-white/70 bg-black/40 px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-black/60 md:text-base"
          >
            Already a member?
          </Link>
        </div>
      </main>
    </div>
  );
}
