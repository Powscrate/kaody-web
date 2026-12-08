import { dictionaries } from './lib/content/dictionaries';
import { asset } from './lib/site';
import { Logo } from './components/Logo';

export const metadata = { title: '404' };

/** Static 404 with the same look as the landing page. */
export default function NotFound() {
  const t = dictionaries.en;
  return (
    <main className="grid min-h-dvh place-items-center px-6 py-24">
      <div className="text-center">
        <Logo size={56} detailed title="Kaody" />
        <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#ff7a1a]">404</p>
        <h1 className="mt-2 font-mono text-3xl font-bold tracking-tight text-[#f3f5f9]">{t.footer.notFound}</h1>
        <p className="mx-auto mt-3 max-w-sm font-mono text-sm text-[#8a93a6]">
          $ cd /&nbsp;→ file not found. <span className="text-[#3ddc84]">Try the home page.</span>
        </p>
        <a href={`${asset('/')}`} className="btn btn-primary mt-8">
          cd ~
        </a>
      </div>
    </main>
  );
}
