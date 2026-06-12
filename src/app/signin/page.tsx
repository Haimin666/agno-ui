"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Spinner, useToast } from "@/components/ui";

interface FormErrors {
  email?: string;
  password?: string;
}

export default function SigninPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ email: boolean; password: boolean }>({
    email: false,
    password: false,
  });
  const [loading, setLoading] = useState(false);

  const validateEmail = (value: string): string | undefined => {
    if (!value) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Please enter a valid email address";
    return undefined;
  };

  const validatePassword = (value: string): string | undefined => {
    if (!value) return "Password is required";
    if (value.length < 6) return "Password must be at least 6 characters";
    return undefined;
  };

  const validate = (): FormErrors => {
    return {
      email: validateEmail(email),
      password: validatePassword(password),
    };
  };

  const handleBlur = (field: "email" | "password") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors = validate();
    setErrors(newErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({ email: true, password: true });
    const newErrors = validate();
    setErrors(newErrors);

    if (newErrors.email || newErrors.password) return;

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast("Sign in successful! Redirecting...", "success");

      setTimeout(() => {
        router.push("/");
      }, 1000);
    } catch {
      toast("Sign in failed. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading) {
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="w-full max-w-sm space-y-6">
        {/* Logo */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF4017]">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 text-white">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold">Welcome back</h1>
          <p className="text-sm text-[#a1a1aa]">Sign in to your account</p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-[#a1a1aa]">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => handleBlur("email")}
              onKeyDown={handleKeyDown}
              placeholder="name@example.com"
              className={`w-full rounded-lg border bg-white/5 px-3 py-2 text-sm text-white placeholder:text-[#a1a1aa] focus:outline-none focus:ring-1 ${
                touched.email && errors.email
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-white/10 focus:border-[#FF4017] focus:ring-[#FF4017]"
              }`}
            />
            {touched.email && errors.email && (
              <p className="mt-1 text-xs text-red-400">{errors.email}</p>
            )}
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-[#a1a1aa]">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => handleBlur("password")}
              onKeyDown={handleKeyDown}
              placeholder="Enter your password"
              className={`w-full rounded-lg border bg-white/5 px-3 py-2 text-sm text-white placeholder:text-[#a1a1aa] focus:outline-none focus:ring-1 ${
                touched.password && errors.password
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-white/10 focus:border-[#FF4017] focus:ring-[#FF4017]"
              }`}
            />
            {touched.password && errors.password && (
              <p className="mt-1 text-xs text-red-400">{errors.password}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF4017] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#FF4017]/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Spinner size="sm" className="text-white" />
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-[#a1a1aa]">
          Don&apos;t have an account?{" "}
          <a href="#" className="text-[#FF4017] hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
