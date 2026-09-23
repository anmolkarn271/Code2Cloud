function AuthLayout({ children, title, description }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-md items-center px-5 py-12">
        <div className="w-full">
          <div className="mb-8 text-center">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
                ☁
              </span>

              Code2Cloud
            </a>

            <h1 className="mt-8 text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              {description}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;