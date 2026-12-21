const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

/** Prices travel as whole cents, so no rounding errors. They become text only for display. */
export function formatPrice(cents: number): string {
  return rupees.format(cents / 100);
}
