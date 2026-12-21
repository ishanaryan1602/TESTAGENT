/** Only allows a path on this site, so a crafted ?next= link cannot send people to another site. */
export function safeRedirect(next: string | string[] | undefined): string {
  if (typeof next !== 'string') return '/';
  if (!next.startsWith('/') || next.startsWith('//') || next.startsWith('/\\')) return '/';
  return next;
}
