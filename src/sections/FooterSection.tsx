import { useState, type FormEvent } from 'react';
import { AxmEmblemSvg } from '@/components/icons/AxiomIcons';
import { ActionLink } from '@/components/ui';
import { FOOTER_BANNER_IMAGE, FOOTER_COLUMNS } from '@/data/axiomData';
import { ScrollParallaxMedia, SlotRollHover } from '@/motion';

export function FooterSection() {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [subHovered, setSubHovered] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !agreed) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="footer"
      aria-label="Axiom Footer"
      className="flex w-full flex-col justify-between bg-axiom-bg text-axiom-text lg:h-[855px]"
    >
      {/* Top Editorial Banner: MOVE YOUR WAY. + Leaping Figure + Masked AXIOM Wordmark */}
      <div className="relative h-[300px] w-full overflow-hidden bg-axiom-bg lg:h-[430px]">
        <ScrollParallaxMedia
          scaleRange={[1.14, 1.02]}
          opacityRange={[0.55, 0.9]}
          className="absolute inset-0 h-full w-full"
        >
          <img
            src={FOOTER_BANNER_IMAGE}
            alt="Figure leaping down a concrete stairwell in black and white"
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
        </ScrollParallaxMedia>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/70"
        />

        {/* Top-Left Slogan */}
        <div className="relative z-20 p-5">
          <h2 className="type-display-md text-axiom-text">
            <span className="block">MOVE</span>
            <span className="block">YOUR WAY.</span>
          </h2>
        </div>

        {/* Monumental Gradient-Masked AXIOM Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-1 z-10 flex select-none justify-center overflow-hidden opacity-45 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0)_0%,rgba(0,0,0,0.78)_100%)] lg:-bottom-6"
        >
          <span className="type-wordmark whitespace-nowrap leading-[0.82] text-axiom-text">
            AXIOM
          </span>
        </div>

        {/* Bottom-Right AXM Geometric Emblem */}
        <div className="absolute bottom-4 right-5 z-20 text-axiom-text">
          <AxmEmblemSvg className="h-10 w-10 lg:h-12 lg:w-12" />
        </div>
      </div>

      {/* Middle 4-Column Link Directory */}
      <div className="grid w-full grid-cols-2 gap-x-5 gap-y-7 border-t border-axiom-muted/55 px-5 py-7 lg:grid-cols-4 lg:py-10">
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.heading} className="flex flex-col gap-3">
            <p className="type-label-md text-axiom-text">{col.heading}</p>
            <ul className="flex flex-col gap-1.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <ActionLink
                    href={link.href}
                    variant="muted"
                    invertMuted
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {link.label}
                  </ActionLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Newsletter Form & Legal Copyright Bar */}
      <div className="flex w-full flex-col justify-between gap-8 border-t border-axiom-muted/60 px-5 py-6 lg:flex-row lg:items-end">
        <form onSubmit={handleSubmit} className="flex w-full max-w-[534px] flex-col gap-3">
          <div className="flex h-12 w-full border border-axiom-muted">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="YOUR EMAIL ADDRESS"
              aria-label="Your email address"
              className="type-input h-full flex-1 bg-transparent px-4 text-axiom-text placeholder:text-axiom-muted focus:outline-none"
            />
            <button
              type="submit"
              onMouseEnter={() => setSubHovered(true)}
              onMouseLeave={() => setSubHovered(false)}
              className="type-label-compact flex h-full w-[135px] shrink-0 items-center justify-center bg-axiom-text text-axiom-bg transition-opacity duration-200 hover:bg-axiom-text/90 focus-visible:outline focus-visible:outline-1 focus-visible:outline-axiom-text lg:w-[224px]"
            >
              <SlotRollHover isHovered={subHovered}>
                {subscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
              </SlotRollHover>
            </button>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="h-3.5 w-3.5 accent-axiom-text"
            />
            <span className="type-micro text-axiom-muted">
              BY SUBSCRIBING YOU AGREE TO THE PRIVACY POLICY
            </span>
          </label>
        </form>

        <div className="flex flex-col items-center gap-3 lg:flex-row lg:items-center lg:gap-7">
          <div className="flex items-center gap-6">
            <a
              href="#top"
              className="type-micro text-axiom-text underline underline-offset-4 hover:text-axiom-muted"
            >
              TERMS &amp; CONDITIONS
            </a>
            <a
              href="#top"
              className="type-micro text-axiom-text underline underline-offset-4 hover:text-axiom-muted"
            >
              PRIVACY POLICY
            </a>
          </div>
          <p className="type-micro text-axiom-text">2025 © AXIOM</p>
        </div>
      </div>
    </footer>
  );
}
