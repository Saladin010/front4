import { InstagramIcon } from '@/components/icons/AxiomIcons';
import { ActionLink } from '@/components/ui';
import { FOLLOW_US_POSTS } from '@/data/axiomData';
import { ContinuousMarquee } from '@/motion';

export function FollowUsSection() {
  return (
    <section
      id="follow-us"
      aria-label="Follow Axiom on Instagram"
      className="w-full bg-axiom-bg pt-section-mobile lg:pt-section-desktop"
    >
      {/* Header / Description / Link */}
      <div className="flex flex-col gap-5 p-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-[10px]">
          <h2 className="type-display-lg text-axiom-text">FOLLOW AXIOM</h2>
          <p className="type-body-lg max-w-description text-axiom-muted">
            WEAR IT YOUR WAY. TAG US ON INSTAGRAM FOR YOUR CHANCE TO BE FEATURED.
          </p>
        </div>

        <ActionLink
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          variant="cta"
          className="self-end"
        >
          FOLLOW US
        </ActionLink>
      </div>

      {/* Continuous Infinite Portrait Gallery Marquee */}
      <ContinuousMarquee durationSeconds={32} pauseOnHover className="w-full">
        <div className="flex gap-[5px] pr-[5px]">
          {FOLLOW_US_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block h-[400px] w-[240px] shrink-0 overflow-hidden border border-axiom-muted/55 bg-axiom-bg lg:h-[429px] lg:w-[300px]"
            >
              <img
                src={post.image}
                alt={post.alt}
                loading="eager"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-axiom-overlay opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <InstagramIcon className="text-axiom-text transition-transform duration-300 group-hover:scale-100 scale-90" />
              </div>
            </a>
          ))}
        </div>
      </ContinuousMarquee>
    </section>
  );
}
