"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
import { open_sans } from "@/app/ui/fonts";

import {
  AtSymbolIcon,
  KeyIcon,
  ExclamationCircleIcon,
  EyeSlashIcon,
  EyeIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

import Alert from "../ui/alert";
import TropCircle from "../ui/trop-circle";

export default function LoginForm() {
  const { status } = useSession();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [status, router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        if (result.error.includes("user not found")) {
          setErrorMessage("Account does not exist. Please sign up.");
        } else if (result.error.includes("incorrect credentials")) {
          setErrorMessage(
            "Incorrect email or password. Please try again."
          );
        } else {
          setErrorMessage("Invalid credentials. Please try again.");
        }
      } else if (result?.ok) {
        router.push("/dashboard");
        router.refresh();
      } else {
        setErrorMessage("Unable to log in. Please try again.");
      }
    } catch (error) {
      setErrorMessage(
        "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`${open_sans.className} w-full max-w-md mx-auto`}>

      {/* Login Form */}
      <div className="overflow-hidden rounded-3xl border border-green-100 bg-white shadow-xl">

        {/* Form Header */}
        <div className="bg-gradient-to-br from-tropical-dark to-tropical-forest px-8 py-10 text-center text-white">

          <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-white p-3 shadow-lg ring-4 ring-white/20">
            <TropCircle />
          </div>

          <h1 className="mb-3 text-3xl font-bold text-tropical-cream">
            Welcome Back
          </h1>

          <p className="text-sm leading-relaxed text-green-100">
            Sign in to your Tropical Landscaping account
            to continue.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 p-8">

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-tropical-dark"
            >
              Email Address
            </label>

            <div className="relative">
              <AtSymbolIcon
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-tropical-accent"
              />

              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="
                  block w-full rounded-xl
                  border border-gray-200
                  bg-tropical-cream
                  py-3 pl-12 pr-4
                  text-sm text-tropical-text
                  placeholder:text-gray-400
                  outline-none
                  transition-all
                  focus:border-tropical-forest
                  focus:ring-2
                  focus:ring-green-100
                  disabled:opacity-60
                "
              />
            </div>
          </div>

          {/* Pass */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-tropical-dark"
            >
              Password
            </label>

            <div className="relative">
              <KeyIcon
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-tropical-accent"
              />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                disabled={isLoading}
                className="
                  block w-full rounded-xl
                  border border-gray-200
                  bg-tropical-cream
                  py-3 pl-12 pr-12
                  text-sm text-tropical-text
                  placeholder:text-gray-400
                  outline-none
                  transition-all
                  focus:border-tropical-forest
                  focus:ring-2
                  focus:ring-green-100
                  disabled:opacity-60
                "
              />

            
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
                aria-pressed={showPassword}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded text-gray-500 hover:text-tropical-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-tropical-forest"
              >
                {showPassword ? (
                  <EyeSlashIcon className="h-5 w-5" />
                ) : (
                  <EyeIcon className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

        
          {errorMessage && (
            <div role="alert" aria-live="polite">
              <Alert
                type="error"
                message={errorMessage}
                icon={
                  <ExclamationCircleIcon className="h-5 w-5" />
                }
              />
            </div>
          )}

          {/* login */}
          <button
            type="submit"
            disabled={isLoading || status === "authenticated"}
            className="
              flex w-full items-center justify-center gap-3
              rounded-xl
              bg-tropical-forest
              px-6 py-3.5
              font-semibold text-white
              shadow-md
              transition-all duration-300
              hover:bg-tropical-dark
              hover:shadow-lg
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-tropical-forest
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {isLoading ? (
              <>
                <span
                  aria-hidden="true"
                  className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"
                />
                Signing in...
              </>
            ) : (
              <>
                Log In
                <ArrowRightIcon className="h-5 w-5" />
              </>
            )}
          </button>

        </form>

        {/* Form footer */}
        <div className="border-t border-green-100 bg-tropical-soft px-8 py-5 text-center">
          <p className="text-sm font-semibold text-tropical-copper">
            Tropical Landscaping Co.
          </p>
        </div>

      </div>
    </div>
  );
}