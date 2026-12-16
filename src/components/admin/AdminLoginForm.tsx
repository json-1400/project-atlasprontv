"use client";
// CLIENT: Admin login form posting credentials to /api/admin/login

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { z } from "zod";

const loginResSchema = z.object({
  ok: z.boolean().optional(),
  error: z.string().optional(),
});

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json: unknown = await res.json();
      const parsed = loginResSchema.parse(json);
      if (!res.ok || !parsed.ok) {
        setErrorMsg(parsed.error ?? "Connexion refusée.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setErrorMsg("Erreur réseau.");
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md space-y-5 rounded-xl border border-[#E3E3E3] bg-white p-6 sm:p-8"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1A1A1A] text-white">
          <Lock className="h-4 w-4 text-[#008060]" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-lg font-bold text-[#0F172A]">Polaris Admin</h1>
          <p className="text-xs text-[#475569]">Atlas Pro ONTV Net</p>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="admin-email" className="block text-sm font-semibold text-[#0F172A]">
          E-mail administrateur
        </label>
        <input
          id="admin-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#008060] focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="admin-password" className="block text-sm font-semibold text-[#0F172A]">
          Mot de passe
        </label>
        <input
          id="admin-password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-[#E3E3E3] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#008060] focus:outline-none"
        />
      </div>

      {errorMsg ? (
        <p className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
          {errorMsg}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-[#008060] px-4 py-3 text-sm font-semibold text-white hover:bg-[#006E52] disabled:opacity-60"
      >
        {loading ? "Vérification..." : "Se connecter"}
      </button>
    </form>
  );
}
