'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Menu, X, User, Heart } from 'lucide-react';
import Link from 'next/link';
import { Cinzel } from 'next/font/google';
import { useCart } from '@/components/cart/CartProvider';
import { useWishlist } from '@/components/wishlist/WishlistProvider';

const cinzel = Cinzel({
  variable: '--font-cinzel',
  subsets: ['latin'],
  weight: ['400', '700'],
});

interface NavItem {
  href: string;
  label: string;
  hasDropdown?: boolean;
}

interface DropdownColumn {
  title: string;
  items: { label: string; href: string }[];
}

const NAV_ITEMS: NavItem[] = [
  { href: '/collections', label: 'Collections', hasDropdown: true },
  { href: '/latelier', label: "L'Atelier" },
  { href: '/rendez-vous', label: 'Rendez-vous' },
];

const DROPDOWN_COLUMNS: DropdownColumn[] = [
  {
    title: 'Robes de Mariée',
    items: [
      { label: 'Collection I · Royale', href: '/collections/robes-de-mariee-royale' },
      { label: 'Collection I · Contemporaine', href: '/collections/robes-de-mariee-contemporaine' },
      { label: 'Collection I · Sirène', href: '/collections/robes-de-mariee-sirene' },
    ],
  },
  {
    title: 'Tailoring & Homme',
    items: [
      { label: 'Smokings Exception', href: '/collections/smokings-exception' },
      { label: 'Costumes Tailoring Moderne', href: '/collections/costumes-tailoring-moderne' },
      { label: 'Garçons d\'Honneur', href: '/collections/garcons-dhonneur' },
    ],
  },
  {
    title: 'Ensembles Couple',
    items: [
      { label: 'Mixte', href: '/collections/ensembles-couple-mixte' },
      { label: 'Prestige', href: '/collections/ensembles-couple-prestige' },
      { label: 'Intemporel', href: '/collections/ensembles-couple-intemporel' },
    ],
  },
  {
    title: 'Cérémonie & Joaillerie',
    items: [
      { label: 'Cortège Demoiselles d\'Honneur', href: '/collections/cortege-demoiselles-dhonneur' },
      { label: 'Alliances & Joaillerie', href: '/collections/alliances-joaillerie' },
      { label: 'Couronnes & Diadèmes', href: '/collections/couronnes-diademes' },
    ],
  },
];

export default function HeaderInternal() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);

  const { count: cartCount, openDrawer: openCart } = useCart();
  const { count: wishlistCount, openDrawer: openWishlist } = useWishlist();

  const collectionsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        collectionsContainerRef.current &&
        !collectionsContainerRef.current.contains(event.target as Node)
      ) {
        setIsCollectionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCollectionsMouseEnter = () => setIsCollectionsOpen(true);
  const handleCollectionsMouseLeave = () => setIsCollectionsOpen(false);

  return (
    <>
      {/* DESKTOP HEADER INTERNAL — fixe en permanence, fond opaque */}
      <nav
        className="
          fixed top-0 inset-x-0 z-40 relative
          bg-[#F9F8F6] border-b border-stone-200/80 shadow-sm
          px-4 sm:px-6 xl:px-8 py-3 md:flex
        "
        aria-label="Navigation principale"
      >
        <div className="flex items-center w-full px-4 sm:px-6 xl:px-8 max-w-7xl mx-auto">
          {/* Logo / Brand - Left */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 mr-8 md:mr-12"
            aria-label="Accueil OXBride Atelier"
          >
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm font-cinzel font-semibold tracking-[0.25em] text-[#2D2825] uppercase">
                OXBRIDE ATELIER
              </span>
              <span className="text-[9px] tracking-[0.22em] text-[#2D2825]/60 uppercase hidden sm:block">
                PARIS · HAUTE COUTURE NUPTIALE
              </span>
            </div>
          </Link>

          {/* Navigation Links - Centered */}
          <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-5 lg:gap-6 xl:gap-8 whitespace-nowrap">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.href}
                className="relative group shrink-0"
                ref={
                  item.hasDropdown ? collectionsContainerRef : undefined
                }
                onMouseEnter={item.hasDropdown ? handleCollectionsMouseEnter : undefined}
                onMouseLeave={item.hasDropdown ? handleCollectionsMouseLeave : undefined}
              >
                <Link
                  href={item.href}
                  className="text-[#2D2825]/90 text-xs md:text-sm font-medium transition-colors hover:text-[#2D2825] whitespace-nowrap"
                >
                  {item.label}
                </Link>

                {item.hasDropdown && (
                  <AnimatePresence>
                    {isCollectionsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="
                          absolute top-full left-1/2 -translate-x-1/2
                          mt-6 w-[90vw] max-w-5xl
                          bg-black/50 backdrop-blur-xl
                          border border-white/10 rounded-3xl p-8 shadow-2xl z-50
                        "
                        onMouseEnter={handleCollectionsMouseEnter}
                        onMouseLeave={handleCollectionsMouseLeave}
                      >
                        <div className="grid grid-cols-4 gap-8">
                          {DROPDOWN_COLUMNS.map((column) => (
                            <div key={column.title}>
                              <h3 className={`${cinzel.variable} font-cinzel text-white text-sm tracking-widest mb-4 font-medium uppercase`}>
                                {column.title}
                              </h3>
                              <ul className="space-y-2">
                                {column.items.map((subItem) => (
                                  <li key={subItem.href}>
                                    <Link
                                      href={subItem.href}
                                      className="text-white/90 text-sm whitespace-nowrap hover:text-white hover:translate-x-1 transition-all duration-200"
                                    >
                                      {subItem.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="absolute inset-y-0 right-0 pr-4 sm:pr-6 xl:pr-8 flex items-center gap-2 xl:gap-4 shrink-0">
            {/* Search */}
            <button
              className="
                p-2 shrink-0 rounded-full bg-white/80 border border-stone-200/80 text-[#2D2825]/70 hover:bg-white hover:text-[#2D2825] transition-all duration-200
              "
              aria-label="Recherche"
            >
              <Search className="h-4 w-4" stroke="currentColor" />
            </button>

            {/* Compte client */}
            <Link
              href="/compte"
              className="
                p-2 shrink-0 rounded-full bg-white/80 border border-stone-200/80 text-[#2D2825]/70 hover:bg-white hover:text-[#2D2825] transition-all duration-200
              "
              aria-label="Mon compte"
            >
              <User className="h-4 w-4" stroke="currentColor" />
            </Link>

            {/* Liste de souhaits */}
            <button
              onClick={openWishlist}
              className="
                relative p-2 shrink-0 rounded-full bg-white/80 border border-stone-200/80 text-[#2D2825]/70 hover:bg-white hover:text-[#2D2825] transition-all duration-200
              "
              aria-label="Liste de souhaits"
            >
              <Heart className="h-4 w-4" stroke="currentColor" />
              {wishlistCount > 0 && (
                <span className="
                  absolute -top-1 -right-1 h-4 w-4 min-w-[1.25rem] rounded-full bg-amber-500
                  text-[9px] font-bold text-black flex items-center justify-center
                ">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={openCart}
              className="
                relative p-2 shrink-0 rounded-full bg-white/80 border border-stone-200/80 text-[#2D2825]/70 hover:bg-white hover:text-[#2D2825] transition-all duration-200
              "
              aria-label="Panier"
            >
              <ShoppingBag className="h-4 w-4" stroke="currentColor" />
              {cartCount > 0 && (
                <span className="
                  absolute -top-1 -right-1 h-4 w-4 min-w-[1.25rem] rounded-full bg-amber-500
                  text-[9px] font-bold text-black flex items-center justify-center
                ">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE HEADER INTERNAL */}
      <nav
        className="
          fixed top-0 inset-x-0 z-40
          bg-[#F9F8F6] border-b border-stone-200/80
          px-4 py-2.5 md:hidden
        "
        aria-label="Navigation mobile"
      >
        <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0"
            aria-label="Accueil OXBride Atelier"
          >
            <div className="flex flex-col">
              <span className="text-xs font-cinzel font-semibold tracking-[0.25em] text-[#2D2825] uppercase">
                OXBRIDE ATELIER
              </span>
              <span className="text-[8px] tracking-[0.22em] text-[#2D2825]/60 uppercase">
                PARIS · HAUTE COUTURE NUPTIALE
              </span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="
                p-1.5 rounded-full bg-[#2D2825]/10 text-[#2D2825]
                hover:bg-[#2D2825]/20 hover:text-amber-600
                transition-all duration-200
              "
              aria-label="Ouvrir le menu"
            >
              <Menu className="h-4 w-4" stroke="currentColor" />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY INTERNAL */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="
                fixed inset-0 z-[61] flex flex-col p-6 md:p-12 overflow-y-auto
              "
            >
              <div className="flex justify-end mb-12">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="
                    p-2 rounded-full bg-white/10 text-[#2D2825]
                    hover:bg-white/20 hover:text-amber-600
                    transition-all duration-200
                  "
                  aria-label="Fermer le menu"
                >
                  <X className="h-5 w-5" stroke="currentColor" />
                </button>
              </div>

              <nav className="flex flex-col gap-4">
                {NAV_ITEMS.map((item) => (
                  <div
                    key={item.href}
                    className="relative group border-b border-stone-200/60 pb-4 last:border-0 last:pb-0"
                  >
                    <Link
                      href={item.href}
                      className="
                        block py-3 text-[#2D2825]/90 text-lg font-medium
                        hover:text-[#2D2825] transition-colors duration-200
                      "
                    >
                      {item.label}
                    </Link>
                  </div>
                ))}
              </nav>

              <div className="mt-auto pt-8 flex flex-col gap-4">
                <button className="w-full py-3 rounded-xl bg-white/10 border border-stone-200/80 text-[#2D2825] hover:bg-[#2D2825]/20 hover:text-amber-600 transition-all duration-200">
                  Accéder à la Collection
                </button>
                <button className="w-full py-3 rounded-xl bg-sable-or-rose text-black font-medium hover:bg-sable-or-rose/90 transition-all duration-200">
                  Réserver un Essayage
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
