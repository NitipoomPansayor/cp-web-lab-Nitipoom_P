"use client";

import { useState } from "react";

/**
 * Small form that calls the backend /greet endpoint (via the /api/greet
 * route handler) and displays the returned greeting message.
 */
export function GreetForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleGreet() {
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const res = await fetch(`/api/greet?name=${encodeURIComponent(name)}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error ?? `Request failed with status ${res.status}`,
        );
      }

      setMessage(data.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <article className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500">
        Greet
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950">
        Say hello
      </h1>
      <p className="mt-4 max-w-prose text-base leading-7 text-zinc-600">
        Enter your name and call the backend /greet endpoint.
      </p>

      <div className="mt-8 flex gap-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          aria-label="Name"
          className="flex-1 rounded-full border border-zinc-200 px-5 py-3 text-sm text-zinc-950 outline-none focus:border-zinc-400"
        />
        <button
          type="button"
          onClick={handleGreet}
          disabled={loading}
          className="inline-flex rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
        >
          {loading ? "Loading..." : "Greet"}
        </button>
      </div>

      {message && (
        <p className="mt-4 text-base leading-7 text-zinc-600" role="status">
          {message}
        </p>
      )}
      {error && (
        <p className="mt-4 text-base leading-7 text-red-600" role="alert">
          {error}
        </p>
      )}
    </article>
  );
}
