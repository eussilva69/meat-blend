import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';

export const metadata: Metadata = { alternates: { canonical: '/blends' } };

/** Endereço curto: /blend leva a /blends. */
export default function BlendAliasPage() {
  permanentRedirect('/blends');
}
