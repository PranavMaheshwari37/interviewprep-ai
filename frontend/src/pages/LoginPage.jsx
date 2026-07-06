import { BrainCircuit } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (mode === "login") {
        await signIn(email, password);
      } else {
        await signUp(email, password);
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-[#f6f8f7] px-4 py-10">
      <section className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm md:grid-cols-[1.05fr_0.95fr]">
        <div className="flex min-h-[520px] flex-col justify-between bg-ink p-8 text-white">
          <div className="flex items-center gap-3 text-lg font-extrabold">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-forest">
              <BrainCircuit size={24} />
            </span>
            InterviewPrep AI
          </div>
          <div>
            <h1 className="max-w-md text-4xl font-black leading-tight">
              Generate a targeted interview prep report in minutes.
            </h1>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-200">
              Research, DSA planning, mock questions, and final recommendations flow through a
              CrewAI-powered workflow built for hackathon-speed execution.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-md bg-white/10 p-3">Research</div>
            <div className="rounded-md bg-white/10 p-3">DSA</div>
            <div className="rounded-md bg-white/10 p-3">Mock</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col justify-center p-8">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-wide text-forest">
              {mode === "login" ? "Welcome back" : "Create account"}
            </p>
            <h2 className="mt-2 text-3xl font-black text-ink">
              {mode === "login" ? "Sign in" : "Start preparing"}
            </h2>
          </div>

          <label className="mb-4 block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Email</span>
            <input
              className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label className="mb-5 block">
            <span className="mb-2 block text-sm font-bold text-slate-700">Password</span>
            <input
              className="w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={6}
              required
            />
          </label>

          {error ? (
            <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
              {error}
            </div>
          ) : null}

          <button
            className="rounded-md bg-forest px-4 py-3 font-extrabold text-white hover:bg-[#185946] disabled:cursor-not-allowed disabled:opacity-70"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
          </button>

          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            className="mt-4 rounded-md px-4 py-3 font-bold text-forest hover:bg-mist"
          >
            {mode === "login" ? "Need an account? Register" : "Already registered? Sign in"}
          </button>
        </form>
      </section>
    </main>
  );
}
