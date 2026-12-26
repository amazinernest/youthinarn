import Link from 'next/link';

export default function RootNotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper p-6 text-center">
      <div><h1 className="text-h2">Page not found</h1><Link href="/" className="mt-6 inline-block underline">Go to the homepage</Link></div>
    </main>
  );
}
