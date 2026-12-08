function PageShell({ title, description, actions, stats, children }) {
  return (
    <section className="mx-auto w-full min-w-0 max-w-[100rem] flex-1">
      <header className="mb-6 flex flex-col gap-4 border-b border-workspace-border pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h1>
          {description ? (
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p>
          ) : null}
        </div>

        {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
      </header>

      {stats ? (
        <div className="mb-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-3">
          {stats}
        </div>
      ) : null}

      {children}
    </section>
  );
}

export { PageShell };
