"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  CircuitBoard,
  Lock,
  LogIn,
  Mail,
  User,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

type Mode = "login" | "register";

const perks = [
  "Upload photos, scans or hand-drawn diagrams",
  "Automatic component detection and value reading",
  "SPICE simulation with waveform view",
  "AI explanations for every component",
];

export function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [busy, setBusy] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    window.setTimeout(() => router.push("/dashboard"), 450);
  }

  const isLogin = mode === "login";

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <main className="relative flex items-center justify-center px-5 py-12">
        <div className="absolute top-5 right-5 lg:hidden">
          <ThemeToggle />
        </div>
        <div className="absolute top-5 left-5 lg:hidden">
          <Logo />
        </div>

        <div className="w-full max-w-md pt-10 lg:pt-0">
          <div className="mb-6 hidden lg:block">
            <Logo />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            {isLogin ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {isLogin
              ? "Log in to open your electronics projects."
              : "Start your first circuit project in under a minute."}
          </p>

          {/* Tab bar */}
          <div
            role="tablist"
            aria-label="Login or register"
            className="mt-6 grid grid-cols-2 gap-1 rounded-xl border border-border/25 bg-surface-low p-1"
          >
            <TabButton
              active={isLogin}
              onClick={() => setMode("login")}
              icon={<LogIn className="h-4 w-4" />}
            >
              Log in
            </TabButton>
            <TabButton
              active={!isLogin}
              onClick={() => setMode("register")}
              icon={<UserPlus className="h-4 w-4" />}
            >
              Register
            </TabButton>
          </div>

          <div
            role="tabpanel"
            key={mode}
            className="mt-5 rounded-xl border border-border/25 bg-card p-5 sm:p-6"
          >
            <form onSubmit={submit} className="space-y-4">
              {!isLogin && (
                <Field
                  icon={<User className="h-4 w-4" />}
                  label="Full name"
                  type="text"
                  placeholder="Asha Verma"
                  autoComplete="name"
                />
              )}
              <Field
                icon={<Mail className="h-4 w-4" />}
                label="Email"
                type="email"
                placeholder="you@college.edu"
                autoComplete="email"
              />
              <Field
                icon={<Lock className="h-4 w-4" />}
                label="Password"
                type="password"
                placeholder={isLogin ? "••••••••" : "At least 8 characters"}
                minLength={isLogin ? 6 : 8}
                autoComplete={isLogin ? "current-password" : "new-password"}
              />

              {isLogin ? (
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 text-muted-foreground">
                    <input type="checkbox" className="accent-[var(--primary)]" />
                    Remember me
                  </label>
                  <button type="button" className="text-primary hover:underline">
                    Forgot password?
                  </button>
                </div>
              ) : (
                <label className="flex items-start gap-2 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 accent-[var(--primary)]"
                  />
                  <span>I agree to the Terms of Service and Privacy Policy.</span>
                </label>
              )}

              <Button type="submit" size="lg" className="w-full" disabled={busy}>
                {busy
                  ? isLogin
                    ? "Logging in…"
                    : "Creating account…"
                  : isLogin
                    ? "Log in"
                    : "Create account"}
                {!busy && <ArrowRight className="h-4 w-4" />}
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border/20" /> or{" "}
              <span className="h-px flex-1 bg-border/20" />
            </div>
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={() => router.push("/dashboard")}
            >
              Continue as guest
            </Button>
          </div>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            {isLogin ? (
              <>
                New to CircuitIQ?{" "}
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className="font-medium text-primary hover:underline"
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="font-medium text-primary hover:underline"
                >
                  Log in
                </button>
              </>
            )}
          </p>
        </div>
      </main>

      <aside className="relative hidden flex-col justify-between overflow-hidden border-l border-border/20 bg-surface-low p-10 lg:flex">
        <div className="pointer-events-none absolute inset-0 grid-canvas opacity-50" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative flex justify-end">
          <ThemeToggle />
        </div>
        <div className="relative max-w-md">
          <CircuitBoard className="mb-5 h-10 w-10 text-primary" />
          <h2 className="text-3xl leading-tight font-bold tracking-tight">
            Turn a circuit photo into full understanding.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Your projects, experiments and reports stay in one place. Open a
            circuit and ask the AI a new question.
          </p>
          <ul className="mt-7 space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-muted-foreground">{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-muted-foreground">
          CircuitIQ · AI-powered electronics intelligence for engineering students.
        </p>
      </aside>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-all",
        active
          ? "bg-primary text-primary-foreground shadow-[0_0_20px_-8px_var(--primary)]"
          : "text-muted-foreground hover:bg-surface-high hover:text-foreground",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

function Field({
  icon,
  label,
  ...props
}: { icon: React.ReactNode; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <span className="relative block">
        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground">
          {icon}
        </span>
        <input
          required
          {...props}
          className="h-11 w-full rounded-lg border border-border/30 bg-input pr-3 pl-9 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-ring/40"
        />
      </span>
    </label>
  );
}
