import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home, LayoutGrid, Images } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error('404 — route inexistante:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf8f5] px-4">
      <div className="max-w-lg w-full text-center">
        <div className="mx-auto mb-6 h-16 w-16 rounded-full border border-[#b8956c] bg-white p-1 overflow-hidden">
          <img
            src="/pwa-icon-192.png"
            alt="HK Event"
            width={64}
            height={64}
            className="h-full w-full object-contain"
          />
        </div>
        <p className="wedding-script text-4xl text-[#b8956c] mb-2">Oups</p>
        <h1 className="font-display text-5xl font-semibold text-[#4a5a44]">404</h1>
        <p className="mt-4 text-lg text-[#7a8b72] font-light">
          La page que vous recherchez n&apos;existe pas ou a été déplacée.
        </p>
        <p className="mt-2 text-sm text-[#7a8b72]/80 break-all">
          {location.pathname}
        </p>
        <div className="wedding-divider my-8 text-[#b8956c]">✦</div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            asChild
            className="wedding-btn-gold rounded-none uppercase tracking-widest"
          >
            <Link to="/">
              <Home className="h-4 w-4 mr-2" />
              Retour à l&apos;accueil
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            className="rounded-none border-[#e8e0d8] text-[#4a5a44]"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Page précédente
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm">
          <Link to="/services" className="inline-flex items-center gap-1 text-[#b8956c] hover:underline">
            <LayoutGrid className="h-4 w-4" />
            Services
          </Link>
          <Link to="/galerie" className="inline-flex items-center gap-1 text-[#b8956c] hover:underline">
            <Images className="h-4 w-4" />
            Galerie
          </Link>
          <Link to="/auth" className="inline-flex items-center gap-1 text-[#b8956c] hover:underline">
            Connexion
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
