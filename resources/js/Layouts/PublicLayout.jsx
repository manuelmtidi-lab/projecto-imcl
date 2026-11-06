import { Link } from '@inertiajs/react';

export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <header className="bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">Nome da Instituição</Link>
          <nav className="flex gap-6">
            <Link href="/" className="hover:underline">Início</Link>
            <Link href="/noticias" className="hover:underline">Notícias</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">
        {children}
      </main>

      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-6xl mx-auto px-6 py-6 text-sm">
          © {new Date().getFullYear()} Nome da Instituição. Luanda, Angola.
        </div>
      </footer>
    </div>
  );
}