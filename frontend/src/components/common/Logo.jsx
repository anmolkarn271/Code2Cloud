import { Cloud } from "lucide-react";

function Logo() {
  return (
    <a
      href="#hero"
      className="flex items-center gap-2.5"
      aria-label="Code2Cloud Home"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
        <Cloud size={20} />
      </div>

      <span className="text-lg font-bold tracking-tight text-slate-900">
        Code2Cloud
      </span>
    </a>
  );
}

export default Logo;