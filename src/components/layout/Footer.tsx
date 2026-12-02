/** @file
 * OXBride Atelier — Pied de page global (Neo-Luxe Lumineux).
 * Fond sable/champagne soutenu `bg-[#EFEAE4]` avec accents dorés/sable
 * `text-[#9A7B5B]` / `border-[#C8B094]`, textes `text-stone-800` / `text-stone-600`.
 * 3 colonnes : Identité + Newsletter | Collections | La Maison & Salons.
 * Barre inférieure : réseaux sociaux, mentions légales, année dynamique, retour en haut.
 *
 * Règle stricte : **toutes les icônes SVG doivent avoir une taille fixe**
 * (`w-4 h-4` ou `w-5 h-5`).
 */

'use client';

import Link from 'next/link';
import { useState, useEffect, type FormEvent } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  ArrowUp,
  MessageSquare,
  ChevronDown,
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

/* ------------------------------------------------------------------ */
/*  Drapeaux SVG                                                      */
/* ------------------------------------------------------------------ */

const FlagFR = () => (
  <svg viewBox="0 0 24 16" className="w-8 h-6 shrink-0" aria-hidden="true">
    <rect width="8" height="16" fill="#001489" />
    <rect width="8" height="16" x="8" fill="#ffffff" />
    <rect width="8" height="16" x="16" fill="#ece829" />
  </svg>
);

const FlagDE = () => (
  <svg viewBox="0 0 24 16" className="w-8 h-6 shrink-0" aria-hidden="true">
    <rect width="24" height="5.33" fill="#000000" />
    <rect width="24" height="5.33" y="5.33" fill="#dd0000" />
    <rect width="24" height="5.34" y="10.67" fill="#ffce00" />
  </svg>
);

const FlagEN = () => (
  <svg viewBox="0 0 60 30" className="w-8 h-6 shrink-0" aria-hidden="true">
    <clipPath id="uk-clip">
      <rect width="60" height="30" />
    </clipPath>
    <g clipPath="url(#uk-clip)">
      <rect width="60" height="30" fill="#00247d" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#c8102e" strokeWidth="2.5" />
      <path d="M30,0 L30,30 M0,15 L60,15" stroke="#ffffff" strokeWidth="10" />
      <path d="M30,0 L30,30 M0,15 L60,15" stroke="#c8102e" strokeWidth="5" />
    </g>
  </svg>
);

const getFlagComponent = (lang: 'fr' | 'de' | 'en') => {
  switch (lang) {
    case 'fr': return <FlagFR />;
    case 'de': return <FlagDE />;
    case 'en': return <FlagEN />;
  }
};

const collections = [
  { label: 'footer_collections', href: '/collections' },
  { label: 'footer_coll_royale', href: '/collections/robes-de-mariee-royale' },
  { label: 'footer_coll_sirene', href: '/collections/robes-de-mariee-sirene' },
  { label: 'footer_coll_smokings', href: '/collections/smokings-exception' },
  { label: 'footer_coll_costumes', href: '/collections/costumes-tailoring-moderne' },
  { label: 'footer_coll_alliances', href: '/collections/alliances-joaillerie' },
];

const maisonLinks = [
  { label: 'footer_maison', href: '/latelier' },
  { label: 'footer_surmesure', href: '/sur-mesure' },
  { label: 'footer_rdv', href: '/rendez-vous' },
  { label: 'footer_savoir_faire', href: '/latelier#savoir-faire' },
  { label: 'footer_matieres', href: '/latelier#matieres' },
];

const salons = [
  {
    city: 'Paris',
    address: 'Place Vendôme, 75001 Paris',
    phone: '+33 1 42 60 00 00',
    hours: 'Mardi – Samedi, 10h – 19h',
  },
  {
    city: 'Bénin',
    address: 'Quartier Akassato, Abomey-Calavi',
    phone: '+229 XX XX XX XX',
    hours: 'Mardi – Samedi, 9h – 18h',
  },
];

const socialLinks = [
  { href: 'https://instagram.com/oxbrideatelier', label: 'Instagram', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>) },
  { href: 'https://facebook.com/oxbrideatelier', label: 'Facebook', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>) },
  { href: 'https://pinterest.com/oxbrideatelier', label: 'Pinterest', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0"><line x1="12" x2="12" y1="2" y2="22"/><path d="M20.5 9a2.5 2.5 0 0 1-4-5v-1c0-2-1-4-3-5 -1 0-2 1-2 2v1c0 1 1 2 2 2 1 0 1 1 1 2a4 4 0 0 1 .8 3.3c-.4 2.2-2.6 3.6-4.8 2.2s-2.8-2.2-2.4-4.4v-1c0-2 1-4 3-5 1 0 2 1 2 2v1c0 1 1 2 2 2 1 0 1 1 1 2a4 4 0 0 1 .8 3.3c-.4 2.2-2.6 3.6-4.8 2.2s-2.8-2.2-2.4-4.4v-1c0-2 1-4 3-5 1 0 2 1 2 2z"/></svg>) },
  { href: 'https://oxbride-atelier.com', label: 'Site web', svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m4.93 4.93l.71.71m14.34 0-.71.71M4.93 19.07l.71-.71m14.34 0-.71-.71"/></svg>) },
];

const legalLinks = [
  { label: 'footer_legal', href: '/mentions-legales' },
  { label: 'footer_privacy_policy', href: '/politique-confidentialite' },
  { label: 'footer_cgv', href: '/cgv' },
  { label: 'footer_accessibility', href: '/accessibilite' },
];

/* ------------------------------------------------------------------ */
/*  Composant                                                          */
/* ------------------------------------------------------------------ */

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const { lang, setLang, t } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const handleNewsletterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletterEmail.trim()) return;

    setNewsletterStatus('loading');

    // Simulation d'appel API (à remplacer par un vrai endpoint)
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setNewsletterStatus('success');
      setNewsletterEmail('');
      // Reset après 5s
      setTimeout(() => setNewsletterStatus('idle'), 5000);
    } catch {
      setNewsletterStatus('error');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#EFEAE4] text-stone-800 border-t border-stone-200" role="contentinfo">
      {/* ================================================================
          Section principale — 4 colonnes
          ================================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* ---------- Colonne 1 : Identité & Newsletter ---------- */}
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-2xl lg:text-3xl font-bold text-stone-900 mb-4">
                {t('header_logo')}
              </h2>
              <p className="text-sm leading-relaxed text-stone-600 max-w-sm">
                {t('footer_identite_desc')}
              </p>
            </div>

            {/* Newsletter */}
            <div className="border-t border-stone-200/60 pt-8">
              <h3 className="font-serif text-lg font-medium text-stone-900 mb-3">
                {t('footer_newsletter')}
              </h3>
              <p className="text-xs leading-relaxed text-stone-500 mb-4 max-w-xs">
                {t('footer_newsletter_desc')}
              </p>

              {newsletterStatus === 'success' ? (
                <div
                  className="flex items-center gap-2 text-sm text-[#9A7B5B]"
                  role="status"
                  aria-live="polite"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t('footer_newsletter_success')}</span>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col sm:flex-row gap-2 max-w-xs"
                  action="#"
                  method="POST"
                >
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    {t('footer_placeholder_email')}
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={t('footer_placeholder_email')}
                    required
                    disabled={newsletterStatus === 'loading'}
                    className="flex-1 rounded-none border border-stone-300/50 bg-white/50 py-3 px-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#9A7B5B] focus:outline-none transition-colors disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={newsletterStatus === 'loading'}
                    className="whitespace-nowrap rounded-none border border-stone-300/50 bg-transparent py-3 px-6 text-xs font-sans uppercase tracking-[0.15em] text-stone-700 hover:border-[#9A7B5B] hover:bg-[#9A7B5B]/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {newsletterStatus === 'loading' ? '...' : t('footer_newsletter_submit')}
                  </button>
                </form>
              )}

              {newsletterStatus === 'error' && (
                <p className="mt-2 text-xs text-red-500" role="alert">
                  {t('footer_newsletter_error')}
                </p>
              )}

              <p className="mt-3 text-[10px] text-stone-400 font-sans">
                <span>{t('footer_newsletter_legal')}</span> <span>.</span>
              </p>
            </div>
          </div>

          {/* ---------- Colonne 2 : Collections ---------- */}
          <nav aria-label={t('footer_collections')}>
            <h2 className="font-serif text-lg font-medium text-stone-900 mb-5">
              {t('footer_collections')}
            </h2>
            <ul className="space-y-3" role="list">
              {collections.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 text-sm text-stone-600 hover:text-[#9A7B5B] transition-colors"
                  >
                    <span
                      className="h-px w-4 shrink-0 bg-stone-300/50 group-hover:bg-[#9A7B5B] transition-colors"
                      aria-hidden="true"
                    />
                    <span>{t(item.label)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ---------- Colonne 3 : La Maison ---------- */}
          <div className="space-y-8">
            <nav aria-label={t('footer_maison')}>
              <h2 className="font-serif text-lg font-medium text-stone-900 mb-5">
                {t('footer_maison')}
              </h2>
              <ul className="space-y-3" role="list">
                {maisonLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-2 text-sm text-stone-600 hover:text-[#9A7B5B] transition-colors"
                    >
                      <span
                        className="h-px w-4 shrink-0 bg-stone-300/50 group-hover:bg-[#9A7B5B] transition-colors"
                        aria-hidden="true"
                      />
                      <span>{t(item.label)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* ---------- Colonne 4 : Salons & Coordonnées ---------- */}
          <div className="space-y-8">
            <div className="border-t border-stone-200/60 pt-8">
              <h3 className="font-serif text-lg font-medium text-stone-900 mb-5">
                {t('footer_salons_title')}
              </h3>
              <div className="space-y-6">
                {salons.map((salon) => (
                  <div key={salon.city} className="space-y-2">
                    <h4 className="text-xs uppercase tracking-[0.2em] font-sans text-[#9A7B5B]/80">
                      {salon.city}
                    </h4>
                    <address className="not-italic text-xs text-stone-500 space-y-1 leading-relaxed">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3 h-3 mt-0.5 shrink-0 text-stone-400" aria-hidden="true" />
                        <span>{salon.address}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Phone className="w-3 h-3 mt-0.5 shrink-0 text-stone-400" aria-hidden="true" />
                        <a
                          href={`tel:${salon.phone.replace(/\s/g, '')}`}
                          className="hover:text-[#9A7B5B] transition-colors"
                        >
                          {salon.phone}
                        </a>
                      </div>
                      <div className="flex items-start gap-2">
                        <Clock className="w-3 h-3 mt-0.5 shrink-0 text-stone-400" aria-hidden="true" />
                        <span>{salon.hours}</span>
                      </div>
                    </address>
                  </div>
                ))}
              </div>
              <Link
                href="/rendez-vous"
                className="mt-6 inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.15em] text-[#9A7B5B] hover:text-stone-900 transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t('footer_rdv_link')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          Barre inférieure
          ================================================================ */}
      <div className="border-t border-stone-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Copyright + mentions */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <p className="text-xs text-stone-400 font-sans">
                {t('footer_copyright').replace('{year}', String(currentYear))}
              </p>
              <span className="hidden sm:block text-stone-300" aria-hidden="true">
                ·
              </span>
              <nav aria-label={t('footer_legal_aria')}>
                <ul className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {legalLinks.map((link, i) => (
                    <li key={link.href} className="flex items-center gap-3">
                      <Link
                        href={link.href}
                        className="text-xs text-stone-500 hover:text-[#9A7B5B] transition-colors"
                      >
                        {t(link.label)}
                      </Link>
                      {i < legalLinks.length - 1 && (
                        <span className="text-stone-300" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Sélecteur de langue - EN PREMIÈRE POSITION */}
            <div className="relative inline-block">
              <button
                type="button"
                onClick={() => setLangOpen((p) => !p)}
                aria-label={t('language_selector')}
                aria-expanded={langOpen}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-300/50 text-stone-600 hover:border-[#9A7B5B] hover:text-[#9A7B5B] transition-colors"
              >
                {getFlagComponent(lang)}
                <ChevronDown className="w-3 h-3 shrink-0 ml-1 text-stone-400 transition-transform duration-200" style={langOpen ? { transform: 'rotate(180deg)' } : {}} aria-hidden="true" />
              </button>
              {langOpen && (
                <div className="absolute bottom-full left-0 mb-2 w-32 rounded-xl border border-stone-200/80 bg-[#F9F8F6] shadow-lg z-50">
                  {['fr', 'de', 'en'].map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => { setLang(l as 'fr' | 'de' | 'en'); setLangOpen(false); }}
                      aria-label={`Langue ${l.toUpperCase()}`}
                      className={`flex w-full items-center gap-2 px-3 py-2 text-xs transition-colors ${
                        lang === l
                          ? 'bg-[#F2ECE4] text-[#9A7B5B] font-medium'
                          : 'text-stone-600 hover:bg-[#F2ECE4]/50'
                      }`}
                    >
                      {getFlagComponent(l as 'fr' | 'de' | 'en')}
                      <span>{l.toUpperCase()}</span>
                      {lang === l && (
                        <span className="ml-auto text-[10px] text-[#9A7B5B]">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Réseaux sociaux + retour en haut */}
            <div className="flex items-center gap-4">
              <nav aria-label={t('footer_rdv_aria')} className="flex items-center gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-300/50 text-stone-500 hover:border-[#9A7B5B] hover:text-[#9A7B5B] transition-colors"
                  >
                    {social.svg}
                  </a>
                ))}
              </nav>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label={t('footer_back_to_top')}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-300/50 text-stone-500 hover:border-[#9A7B5B] hover:text-[#9A7B5B] transition-colors"
              >
                <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}