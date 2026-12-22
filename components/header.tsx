
'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa';

interface HeaderProps {
  showBackButton?: boolean;
}

export default function Header({ showBackButton = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [headerHovered, setHeaderHovered] = useState(false);
  const [cityPhone, setCityPhone] = useState('07337 976694');
  const [cityPhoneLink, setCityPhoneLink] = useState('+447418628511');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    const path = pathname.toLowerCase();

    if (path === '/birmingham') {
      setCityPhone('0121 838 5771');
      setCityPhoneLink('+441218385771');
    } else if (path === '/leicester') {
      setCityPhone('0116 504 4442');
      setCityPhoneLink('+441165044442');
    } else if (path === '/coventry') {
      setCityPhone('024 7552 2454');
      setCityPhoneLink('+442475522454');
    } else if (path === '/walsall' || path === '/wolverhampton') {
      setCityPhone('01902 962 502');
      setCityPhoneLink('+441902962502');
    } else {
      setCityPhone('07337 976694');
      setCityPhoneLink('+447418628511');
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '#services' },
    { label: 'Areas', href: '#areas' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Blogs', href: '/blog' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const getNavHref = (href: string) => {
    if (href === '/') return '/';
    if (href.startsWith('/')) return href;
    return showBackButton ? `/${href}` : href;
  };

  return (
    <header
      onMouseEnter={() => setHeaderHovered(true)}
      onMouseLeave={() => setHeaderHovered(false)}
      className={`fixed top-0 left-0 right-0 z-50 transition-opacity duration-300 ${
        headerHovered ? 'opacity-100' : 'opacity-25'
      } bg-white shadow-sm border-b border-blue-100 xl:h-[52px] xl:overflow-hidden ${
        scrolled ? 'shadow-lg' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-5 xl:px-6 h-full">

        {/* Desktop Layout */}
        <div className="hidden xl:flex items-center justify-between gap-3 h-full">

          {/* Logo */}
          <a href="/" className="flex items-center gap-1.5 shrink-0">
            <Image
              src="/uk-bg.webp"
              alt="GB Waste Removals"
              width={40}
              height={40}
              className="w-10 h-10 object-contain shrink-0"
            />
            <div className="shrink-0">
              <span className="text-lg font-extrabold block text-[#0A1F44] leading-none tracking-tight">
                GB WASTE
              </span>
              <span className="text-[11px] font-bold text-[#CF142B] uppercase tracking-[0.15em]">
                Removals UK
              </span>
            </div>
          </a>

          {/* Navigation */}
          <nav className="flex items-center gap-4 shrink-0">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={getNavHref(link.href)}
                className="text-sm font-semibold text-[#071739] hover:text-[#CF142B] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`tel:${cityPhoneLink}`}
              className="flex items-center gap-1.5 bg-[#0A1F44] hover:bg-[#CF142B] text-sm font-semibold text-white px-3.5 py-2 rounded-md transition-all shadow-sm whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              {cityPhone}
            </a>

            <a
              href="https://wa.me/447348481092"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1EBE5D] text-sm font-semibold text-white px-3.5 py-2 rounded-md transition-all shadow-sm whitespace-nowrap"
            >
              <FaWhatsapp className="w-4 h-4 shrink-0" />
              WhatsApp
            </a>

            <a
              href={showBackButton ? '/#quote-form' : '#quote-form'}
              className="bg-[#CF142B] hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-md transition-all shadow-sm whitespace-nowrap"
            >
              Free Quote
            </a>
          </div>
        </div>

        {/* Mobile and Tablet Layout - unchanged */}
        <div className="xl:hidden py-1.5">
          <div className="flex items-center justify-between gap-2">
            <a href="/" className="flex items-center gap-1.5 min-w-0">
              <Image
                src="/uk-bg.webp"
                alt="GB Waste Removals"
                width={40}
                height={40}
                className="w-9 h-9 object-contain rounded-lg shrink-0"
              />
              <div className="leading-none min-w-0">
                <span className="text-sm font-extrabold block text-[#071739] truncate">
                  GB WASTE
                </span>
                <span className="text-[9px] font-bold text-[#CF142B] uppercase tracking-[0.15em] block">
                  Removals UK
                </span>
              </div>
            </a>

            <div className="flex items-center gap-1.5 shrink-0">
              <a
                href={`tel:${cityPhoneLink}`}
                className="flex items-center justify-center bg-[#0A1F44] hover:bg-[#CF142B] text-white w-8 h-8 rounded-lg transition-all shadow-sm"
                aria-label="Call GB Waste Removals"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://wa.me/447348481092"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center bg-[#25D366] hover:bg-[#1EBE5D] text-white w-8 h-8 rounded-lg transition-all shadow-sm"
                aria-label="WhatsApp GB Waste Removals"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
              </a>

              <a
                href={showBackButton ? '/#quote-form' : '#quote-form'}
                className="bg-[#CF142B] hover:bg-red-700 text-white text-[11px] font-bold px-2.5 py-2 rounded-lg whitespace-nowrap transition-all shadow-sm"
              >
                Free Quote
              </a>
            </div>
          </div>

          <div className="overflow-x-auto no-scrollbar mt-1.5">
            <nav className="flex items-center gap-4 w-max min-w-full justify-center px-1 pb-0.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={getNavHref(link.href)}
                  className="text-[11px] whitespace-nowrap font-semibold text-[#0A1F44] hover:text-[#CF142B] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
