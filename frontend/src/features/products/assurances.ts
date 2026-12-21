import { RotateCcw, ShieldCheck, Truck } from 'lucide-react';

// The same for every product, so it is written here and not stored.
export const ASSURANCES = [
  { icon: Truck, title: 'Free delivery', text: 'On orders above ₹999' },
  { icon: RotateCcw, title: 'Easy returns', text: 'Within 7 days' },
  { icon: ShieldCheck, title: '1 year warranty', text: 'On every product' },
] as const;
