import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { ARTISTS, DEFAULT_ARTIST_ID } from '../data/exhibitionData';

interface HeaderProps {
  currentArtistId?: string;
}

export function Header({ currentArtistId }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeId = currentArtistId || DEFAULT_ARTIST_ID;
  const currentIndex = ARTISTS.findIndex((a) => a.id === activeId);
  const nextArtist = ARTISTS[(currentIndex + 1) % ARTISTS.length];

  const navItems = [
    { label: '序言', to: '/' },
    { label: '星象图谱', to: '/network' },
    { label: '作品总览', to: '/explore' },
    { label: '艺术家', to: '/artists' },
    { label: '尾声', to: '/epilogue' },
  ];

  const isActive = (path: string) =>
    path === '/network'
      ? location.pathname === '/network' || location.pathname === '/map'
      : location.pathname === path;

  const handleNextArtist = () => {
    setMobileMenuOpen(false);
    navigate(`/artist/${nextArtist.id}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/92 backdrop-blur-md text-[#F2EFE9] border-b border-[#25242A]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-8">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="font-display text-lg font-semibold tracking-[0.04em] text-[#F2EFE9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CBB07A]"
        >
          真实与谎言
        </Link>

        <nav
          aria-label="主导航栏"
          className="hidden md:flex items-center gap-8 text-[13.5px] font-medium tracking-wide text-[#98958E]"
        >
          {navItems.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 border-b ${
                  active
                    ? 'text-[#F2EFE9] border-[#CBB07A]'
                    : 'border-transparent hover:text-[#F2EFE9] hover:border-[#4A4740]'
                } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CBB07A]`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleNextArtist}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#EAE3D2] bg-[#141418] border border-[#34312C] hover:bg-[#CBB07A] hover:border-[#CBB07A] hover:text-[#0C0C0E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CBB07A]"
          >
            <span>下一位艺术家</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? '关闭导航菜单' : '打开导航菜单'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#F2EFE9] border border-[#2E2E36] hover:border-[#F2EFE9] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#24242B] bg-[#09090B] px-4 py-4 space-y-3">
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 text-sm font-medium border-b border-[#1E1E24] ${
                  isActive(item.to) ? 'text-[#CBB07A]' : 'text-[#F2EFE9]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleNextArtist}
            className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-medium border border-[#2E2E36] bg-[#151519] text-[#F2EFE9]"
          >
            <span>下一位艺术家：{nextArtist.name}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </header>
  );
}
