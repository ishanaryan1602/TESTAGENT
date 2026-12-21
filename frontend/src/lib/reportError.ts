/** The one way frontend errors reach the logs. It never throws, because it runs inside error handling. */
export function reportError(error: unknown, source = 'client'): void {
  const err = error instanceof Error ? error : new Error(String(error));

  void fetch('/api/log', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      message: err.message,
      stack: err.stack,
      source,
      url: window.location.pathname,
    }),
    keepalive: true, // lets the request finish even if the page is closing
  }).catch(() => undefined);
}
