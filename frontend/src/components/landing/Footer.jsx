import Logo from "../common/Logo";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-sm">
            <Logo />

            <p className="mt-5 text-sm leading-6 text-slate-400">
              A developer-friendly platform for simplifying
              application deployment.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 sm:grid-cols-3">
            <FooterColumn
              title="Product"
              links={[
                ["Features", "#features"],
                ["How it works", "#how-it-works"],
                ["Security", "#security"],
              ]}
            />

            <FooterColumn
              title="Platform"
              links={[
                ["Deployments", "#features"],
                ["Logs", "#features"],
                ["Monitoring", "#features"],
              ]}
            />

            <FooterColumn
              title="Resources"
              links={[
                ["Documentation", "#how-it-works"],
                ["GitHub", "#features"],
                ["Security", "#security"],
              ]}
            />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Code2Cloud. All rights reserved.</span>

          <span>Built for developers.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">
        {title}
      </h3>

      <div className="mt-4 flex flex-col gap-3">
        {links.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="text-sm text-slate-400 transition hover:text-white"
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default Footer;