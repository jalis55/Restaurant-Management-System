function DataState({ isLoading, error, empty, children, loadingLabel = "Loading data..." }) {
  if (isLoading) {
    return (
      <div className="workspace-panel p-6 text-sm text-muted-foreground" role="status">
        {loadingLabel}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700" role="alert">
        {error}
      </div>
    );
  }

  if (empty) {
    return (
      <div className="workspace-panel p-6 text-sm text-muted-foreground">
        Nothing to show yet.
      </div>
    );
  }

  return children;
}

export { DataState };
