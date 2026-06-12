"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useLoginMutation } from "@/modules/auth/api/auth.api";
import { tokenService } from "@/modules/auth/services/token.service";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { validationService } from "../services/auth.services";

export default function LoginPage() {
  const router = useRouter();
  const [loginMutation, { isLoading }] = useLoginMutation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate email
    if (!validationService.isValidEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    // Validate password not empty
    if (!password) {
      toast.error("Please enter your password");
      return;
    }

    try {
      const response = await loginMutation({ email, password }).unwrap();
      if (response.success && response.data?.tokens?.accessToken) {
        tokenService.setAccessToken(response.data.tokens.accessToken);
        toast.success("Login successful!");
        router.push("/dashboard");
      }
    } catch (error: unknown) {
      const err = error as { data?: { message?: string } };
      toast.error(err?.data?.message || "Login failed. Please try again.");
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-950 text-white">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-violet-500/20 blur-[120px]" />
        <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-[120px]" />
      </div>

      <div className="container mx-auto flex min-h-screen items-center justify-center px-4 py-10">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg lg:grid-cols-2">
          {/* Left - Branding */}
          <div className="hidden flex-col justify-center bg-linear-to-br from-violet-900/40 to-indigo-900/20 p-12 lg:flex">
            <span className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-300">
              Admin Portal
            </span>
            <h1 className="mb-6 text-5xl font-bold">Psychify ✨</h1>
            <p className="max-w-md text-lg text-slate-300">
              Manage astrologers, tarot readings, users, bookings, content, and
              platform settings from a single dashboard.
            </p>
          </div>

          {/* Right - Login Form */}
          <div className="flex items-center p-8 sm:p-12">
            <div className="mx-auto w-full max-w-md">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold">Admin Login</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Sign in to access the Psychify dashboard
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="admin@psychify.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-violet-500"
                    required
                    disabled={isLoading}
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm text-slate-300"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-16 outline-none transition focus:border-violet-500"
                      required
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-violet-300 hover:text-violet-200"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 font-medium transition hover:bg-violet-500 disabled:opacity-50"
                >
                  {isLoading && <Loader2 className="h-5 w-5 animate-spin" />}
                  {isLoading ? "Logging in..." : "Login"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
