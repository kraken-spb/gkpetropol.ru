"use client";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <html>
      <body>
        <main className="container py-20">
          <h1 className="text-3xl font-bold">Ошибка сервера</h1>
          <p className="mt-3 text-slate-600">{error.message}</p>
          <button className="mt-6 rounded bg-slate-900 px-4 py-2 text-white" onClick={reset}>
            Повторить
          </button>
        </main>
      </body>
    </html>
  );
}
