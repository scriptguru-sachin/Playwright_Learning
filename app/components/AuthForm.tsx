"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState, useSyncExternalStore } from "react";
import { register, signIn } from "../lib/demo-auth";

type AuthFormProps = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isSignup = mode === "signup";
  const [error, setError] = useState("");
  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (isSignup) {
      if (name.length < 2) {
        setError("Enter a name with at least 2 characters.");
        return;
      }

      if (password.length < 8) {
        setError("Your password must be at least 8 characters.");
        return;
      }

      if (password !== formData.get("confirmPassword")) {
        setError("Your passwords do not match.");
        return;
      }
    }

    try {
      if (isSignup) {
        register(name, email, password);
      } else {
        signIn(email, password);
      }

      router.push("/dashboard");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "We couldn't complete your request. Please try again.",
      );
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-story" aria-label="About Northstar">
        <Link className="brand brand-light" href="/login" aria-label="Northstar home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>northstar</span>
        </Link>
        <div className="story-copy">
          <p className="eyebrow">YOUR WORK, IN GOOD COMPANY</p>
          <h1>Make room for work that matters.</h1>
          <p className="story-description">
            A calmer place to bring your team together, find your focus, and make
            meaningful progress.
          </p>
        </div>
        <div className="story-footer">
          <span className="avatar-stack" aria-hidden="true">
            <span>AM</span><span>JK</span><span>SL</span><span>+8</span>
          </span>
          <p>Thoughtful work happens together.</p>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-topline">
          <span>WORKSPACE ACCESS</span>
          <span className="secure-label"><span aria-hidden="true">●</span> Secure sign in</span>
        </div>
        <div className="auth-card">
          <p className="eyebrow accent-eyebrow">{isSignup ? "GET STARTED" : "WELCOME BACK"}</p>
          <h2>{isSignup ? "Create your account" : "Sign in to Northstar"}</h2>
          <p className="auth-subtitle">
            {isSignup
              ? "Start building a more focused way to work."
              : "Your team's best work is right where you left it."}
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isSignup && (
              <label className="field">
                <span>Full name</span>
                <input
                  autoComplete="name"
                  name="name"
                  placeholder="e.g. Alex Morgan"
                  required
                  minLength={2}
                />
              </label>
            )}
            <label className="field">
              <span>Work email</span>
              <input
                autoComplete="email"
                name="email"
                placeholder="you@company.com"
                type="email"
                required
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                autoComplete={isSignup ? "new-password" : "current-password"}
                name="password"
                placeholder={isSignup ? "At least 8 characters" : "Enter your password"}
                type="password"
                required
                minLength={isSignup ? 8 : undefined}
              />
            </label>
            {isSignup && (
              <label className="field">
                <span>Confirm password</span>
                <input
                  autoComplete="new-password"
                  name="confirmPassword"
                  placeholder="Enter your password again"
                  type="password"
                  required
                />
              </label>
            )}

            {!isSignup && (
              <div className="form-meta">
                <label className="remember-option">
                  <input type="checkbox" name="remember" />
                  <span>Remember me</span>
                </label>
                <span className="forgot-note">Forgot password?</span>
              </div>
            )}

            {error && <p className="form-error" role="alert">{error}</p>}
            <button
              className="button button-primary submit-button"
              type="submit"
              disabled={!isHydrated}
            >
              {isSignup ? "Create account" : "Sign in"}
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="auth-switch">
            {isSignup ? "Already have an account?" : "New to Northstar?"}{" "}
            <Link href={isSignup ? "/login" : "/signup"}>
              {isSignup ? "Sign in" : "Create an account"}
            </Link>
          </p>
        </div>
        <p className="legal-note">
          By continuing, you agree to our <a href="#terms">Terms</a> and{" "}
          <a href="#privacy">Privacy Policy</a>.
        </p>
      </section>
    </main>
  );
}
