import { BrainCircuit, LogOut, Plus } from "lucide-react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext.jsx";

export default function AppShell() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  function handleSignOut() {
    signOut();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-[#f6f8f7]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/dashboard" className="flex items-center gap-3 font-extrabold text-ink">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-forest text-white">
              <BrainCircuit size={22} />
            </span>
            <span>InterviewPrep AI</span>
          </Link>

          <nav className="flex items-center gap-2">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-semibold ${
                  isActive ? "bg-mist text-ink" : "text-slate-600 hover:bg-slate-100"
                }`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/reports/new"
              className="inline-flex items-center gap-2 rounded-md bg-coral px-3 py-2 text-sm font-bold text-white hover:bg-[#c54d40]"
            >
              <Plus size={16} />
              New
            </NavLink>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              title={`Signed in as ${user?.email}`}
            >
              <LogOut size={16} />
              Sign out
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
