"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  FilePenLine,
  MessageSquare,
  PanelsTopLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminLogin() {
  const router = useRouter();
  const pending = useRef(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-8 sm:px-10 sm:py-10">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-200"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white p-2">
            <Image
              src="/logo.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
              priority
            />
          </span>
          <span className="text-lg font-semibold tracking-tight">
            DetaLabs <span className="text-gold-200">AI</span>
          </span>
        </Link>
        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-24 lg:py-16">
          <section aria-label="Insights studio introduction" className="max-w-xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.18em] text-gold-200">
              DetaLabs Insights Studio
            </p>
            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Your next idea.
              <br />
              <span className="text-gold-200">Ready to publish.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-300">
              A space to write, refine and share what we’re building at
              DetaLabs.
            </p>
            <ul className="mt-10 hidden space-y-5 text-slate-300 lg:block">
              {[
                { Icon: FilePenLine, label: "Write and preview your articles" },
                {
                  Icon: PanelsTopLeft,
                  label: "Manage drafts and published posts",
                },
                { Icon: MessageSquare, label: "Review your readers’ comments" },
              ].map(({ Icon, label }) => (
                <li className="flex items-center gap-3" key={label}>
                  <Icon className="h-5 w-5 text-gold-200" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </section>
          <section
            aria-labelledby="signin-heading"
            className="w-full rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl shadow-black/20 sm:p-9"
          >
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-800">
              <LockKeyhole
                className="h-5 w-5 text-gold-200"
                aria-hidden="true"
              />
            </div>
            <h2
              id="signin-heading"
              className="text-2xl font-semibold tracking-tight"
            >
              Sign in to your studio
            </h2>
            <p className="mb-8 mt-2 text-base leading-relaxed text-slate-300">
              Use your DetaLabs admin account to continue.
            </p>
            <form
              className="space-y-5"
              aria-busy={loading}
              onSubmit={async (event) => {
                event.preventDefault();
                if (pending.current) return;
                if (!email.trim() || !password) {
                  setError("Enter your email and password.");
                  return;
                }
                pending.current = true;
                setLoading(true);
                setError("");
                try {
                  const response = await fetch("/api/admin/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: email.trim(), password }),
                  });
                  const data = await response.json().catch(() => null);
                  if (!response.ok)
                    throw new Error(
                      typeof data?.error === "string"
                        ? data.error
                        : "Sign-in is temporarily unavailable. Please try again.",
                    );
                  router.replace("/admin/uploader");
                  router.refresh();
                } catch (error) {
                  setError(
                    error instanceof TypeError
                      ? "We couldn’t connect. Check your connection and try again."
                      : error instanceof Error
                        ? error.message
                        : "Unable to sign in. Please try again.",
                  );
                  pending.current = false;
                  setLoading(false);
                }
              }}
            >
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-100"
                >
                  Email address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  maxLength={254}
                  disabled={loading}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                  placeholder="you@detalabsai.com"
                  aria-describedby={error ? "signin-error" : undefined}
                  className="h-12 border-slate-600 bg-slate-800 text-base text-white placeholder:text-slate-400 focus-visible:ring-gold-200"
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-slate-100"
                >
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    disabled={loading}
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setError("");
                    }}
                    onKeyUp={(event) =>
                      setCapsLock(event.getModifierState("CapsLock"))
                    }
                    onKeyDown={(event) =>
                      setCapsLock(event.getModifierState("CapsLock"))
                    }
                    onBlur={() => setCapsLock(false)}
                    placeholder="Enter your password"
                    aria-describedby={
                      [
                        capsLock ? "caps-lock-warning" : "",
                        error ? "signin-error" : "",
                      ]
                        .filter(Boolean)
                        .join(" ") || undefined
                    }
                    className="h-12 border-slate-600 bg-slate-800 pr-12 text-base text-white placeholder:text-slate-400 focus-visible:ring-gold-200"
                  />
                  <button
                    type="button"
                    disabled={loading}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-md text-slate-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-200"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {capsLock && (
                  <p
                    id="caps-lock-warning"
                    role="status"
                    className="mt-2 text-sm text-gold-200"
                  >
                    Caps Lock is on.
                  </p>
                )}
              </div>
              {error && (
                <p
                  id="signin-error"
                  role="alert"
                  className="rounded-lg border border-red-800 bg-red-950 p-3 text-sm leading-relaxed text-red-100"
                >
                  {error}
                </p>
              )}
              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="w-full gap-2 text-base"
              >
                {loading && (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                {loading ? "Signing in…" : "Sign in"}
              </Button>
            </form>
            <p className="mt-6 border-t border-slate-700 pt-5 text-sm leading-relaxed text-slate-400">
              Need access or a password reset? Contact your site administrator.
            </p>
          </section>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-6 text-sm text-slate-400">
          <Link
            href="/"
            className="rounded-sm hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-200"
          >
            Back to website
          </Link>
          <span>Admin access · DetaLabs AI</span>
        </footer>
      </div>
    </main>
  );
}
