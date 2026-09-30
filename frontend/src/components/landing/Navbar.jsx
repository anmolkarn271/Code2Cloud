import Logo from "../common/Logo";
import Button from "../common/Button";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-8xl items-center justify-between px-7 lg:scroll-px-8">
        <Logo />


        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#features"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
          >
            How it works
          </a>

          <a
            href="#security"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
          >
            Security
          </a>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            <Button variant="secondary">
              Log in
            </Button>
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-slate-900 px-0.5 py-0.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <Button>
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;