import { ArrowRight, LoaderCircle, LockKeyhole, UserRound, UtensilsCrossed } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo = location.state?.from?.pathname || "/";

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await login(form);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.data?.detail || "Invalid credentials. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-workspace px-4 py-8 sm:px-6">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-workspace-border bg-white shadow-sm md:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-center gap-5 bg-brand-dark p-7 text-white md:p-10">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-brand text-brand-dark">
              <UtensilsCrossed className="size-5" aria-hidden="true" />
            </div>
            <p className="text-lg font-semibold tracking-tight">KitchenSync</p>
          </div>
          <p className="text-sm leading-6 text-white/75">
            Manage orders, reservations, and menus from the staff workspace.
          </p>
        </div>

        <div className="p-7 sm:p-9 md:p-10">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Staff sign in</h1>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="username" className="block text-sm font-medium text-foreground">
                Username / Staff ID
              </label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-muted-foreground" aria-hidden="true" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  placeholder="demo"
                  required
                  value={form.username}
                  onChange={handleChange}
                  className="workspace-field h-11 w-full pl-9 pr-3 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-sm font-medium text-foreground">
                Password
              </label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-muted-foreground" aria-hidden="true" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="demo@123"
                  required
                  value={form.password}
                  onChange={handleChange}
                  className="workspace-field h-11 w-full pl-9 pr-3 text-sm"
                />
              </div>
            </div>

            {error ? (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700" role="alert">
                {error}
              </div>
            ) : null}

            <Button type="submit" disabled={isSubmitting} className="h-11 w-full">
              {isSubmitting ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                  Signing in…
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}

export { LoginPage };
