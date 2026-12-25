import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";
import Motif from "../components/Motif";
import SolidCta from "../components/SolidCta";
import ResponsiveImage from "../components/ResponsiveImage";
import { hideaway, pageSeo } from "../data/site";

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

/**
 * The page's editorial grid, shared by the introduction, values and work
 * sections so their columns line up down the page: a 5/7 split from lg,
 * the right column starting 4rem past the column line (drawn as a hairline
 * in the introduction only). Stacks below lg.
 */
const grid = "mx-auto grid max-w-page grid-cols-1 gap-y-10 lg:grid-cols-12";
const leftCol = "lg:col-span-5 lg:pr-16";
const rightCol = "lg:col-span-7 lg:pl-16";

/** Section H2s below the hero: the statement size every partner page uses
 * for its section and closing-band headings (text-heading-lg, 34 → 44px). */
const sectionHeading = "font-display text-heading-lg text-balance text-[var(--color-text)]";

export default function TattooStudio() {
  const { values, booking, gallery } = hideaway;

  return (
    // Paragraphs on this page are justified at every width (the site-wide
    // rule in index.css stops at 640px and skips centred blocks). Words are
    // never hyphenated, as site-wide. In the centred booking band the last
    // (or only) line stays centred, so a short line is not pulled to the
    // left of the centre axis. Lines fill normally (text-wrap: wrap) rather
    // than balanced or "pretty", which shorten lines on purpose and left
    // justification wide gaps to fill.
    //
    // Two paragraphs keep their original setting, by request: the hero
    // subtitle (left-aligned, as on every hero) and the closing "Our studio"
    // statement (#philosophy, centred and balanced). The values lead is
    // justified across the full column, so its right edge meets the value
    // rows below it (by request).
    //
    // display: contents, so the wrapper adds no box and changes no layout.
    <div className="contents [&_p:not(.hero-viewport_*,#philosophy_*)]:text-justify [&_p:not(.hero-viewport_*,#philosophy_*)]:hyphens-none [&_p:not(.hero-viewport_*,#philosophy_*)]:text-wrap [&_.text-center_p:not(#philosophy_*)]:[text-align-last:center]">
      <Seo
        {...pageSeo.tattooStudio}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "TattooParlor",
          name: hideaway.name,
          logo: `https://www.noya.com.np${hideaway.logo}`,
          telephone: booking.whatsappDisplay.replace(/\s/g, ""),
          sameAs: [hideaway.instagram],
        }}
      />
      <PageHero
        eyebrow={hideaway.name}
        title="Art Without Boundaries"
        subtitle={hideaway.tagline}
        // The studio's own film, video only (as Restaurant): a portrait
        // clip, centred in the landscape hero the same way Beirut's is.
        // It has no end card, so it loops over its full length.
        videoSrc={hideaway.heroVideo}
        controls
        // Medium: ceiling lights and windows run bright in places, but the
        // lower frame behind the text is the studio's dark stone floor.
        scrim="medium"
      />

      {/* Introduction: label, heading and the studio's logo on the left;
          the copy on the right, past a hairline column rule. The logo sits
          on the light ground its black lettering is drawn for; its frame
          crops only the canvas's transparent margin (the lettering fills
          rows 188–380 of 600), never the wordmark itself. */}
      <section
        id="studio"
        className="relative scroll-mt-[var(--nav-height)] bg-[var(--color-background-secondary)] px-6 py-section-lg md:px-10"
      >
        <div className={grid}>
          <div className={leftCol}>
            <span className="eyebrow">{hideaway.category}</span>
            {/* Three set lines, by request: "A studio where / everyone is /
                welcome." Each is a block, so the break holds at every width;
                the spaces at the breaks keep the text one sentence for
                screen readers and copy-paste. */}
            <h2 className={`mt-5 ${sectionHeading}`}>
              <span className="block">A studio where </span>
              <span className="block">everyone is </span>
              <span className="block">welcome.</span>
            </h2>
            <div className="mt-10 aspect-[13/5] w-48 overflow-hidden md:w-56">
              <img
                src={hideaway.logo}
                alt={hideaway.name}
                width={600}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_46%]"
              />
            </div>
          </div>
          <div
            className={`${rightCol} border-t border-[var(--color-border)] pt-10 lg:border-t-0 lg:border-l lg:pt-3 [&>p]:max-w-[38rem] [&>p]:text-body [&>p]:text-[var(--color-text-secondary)] [&>p+p]:mt-6`}
          >
            <p>
              Each of the independent businesses NOYA introduces brings a craft of its own: Lebanese
              cooking at Beirut, place-based jewellery at AMEYA Studio, journeys across Nepal with
              Ananya Holidays. Hideaway by Tattoo Biz brings the art of tattooing.
            </p>
            <p>
              What sets the studio apart is how it treats the people who come through its door. Its
              values are set out below, in the studio's own words.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values & Commitment: the client's statement word for word and
          in order. The opening belief leads in the display serif; the three
          commitments follow close under it as ruled rows, each in three
          fixed columns (number, value, commitment) set on one shared
          first-line baseline, so they read as one aligned table. */}
      <section
        id="values"
        className="relative scroll-mt-[var(--nav-height)] bg-[var(--color-background)] px-6 pt-section-lg pb-section md:px-10"
      >
        <div className={grid}>
          <div className={leftCol}>
            <span className="eyebrow">{hideaway.name}</span>
            <h2 className={`mt-5 max-w-[10ch] ${sectionHeading}`}>Our Values &amp; Commitment</h2>
          </div>
          <div className={rightCol}>
            {/* text-pretty! (over the page rule's text-wrap: wrap) keeps a lone
                word off the last line; the justified edge is unaffected. */}
            <p className="font-display text-heading text-pretty! text-[var(--color-text)] lg:pt-3">
              {values.lead}
            </p>
            <ul className="mt-8 border-t border-[var(--color-border)] lg:mt-10">
              {values.points.map((point, i) => (
                <li
                  key={point.title}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-4 gap-y-2 border-b border-[var(--color-border)] py-5 sm:grid-cols-[2.5rem_minmax(0,9rem)_minmax(0,1fr)] sm:gap-x-6 md:py-6"
                >
                  <span
                    aria-hidden="true"
                    className="text-small tabular-nums text-[var(--color-text-secondary)]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-title text-[var(--color-text)]">{point.title}</h3>
                  {/* Flush left (text-left! over the page's justify rule): in this
                      ~450px column, justifying opened word gaps of up to
                      24px where a long word such as "celebrated" would not
                      fit; hyphenation is not applied reliably. */}
                  <p className="col-span-2 text-left! text-body text-[var(--color-text-secondary)] sm:col-span-1 sm:col-start-3">
                    {point.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The statement's closing line, set on its own: a hairline motif,
          the statement in the display serif within a fixed measure, then
          its label. Centred and balanced (not justified), by request. */}
      <section
        id="philosophy"
        className="relative scroll-mt-[var(--nav-height)] border-y border-[var(--color-border)] bg-[var(--color-background-secondary)] px-6 py-section-lg text-center md:px-10"
      >
        <div className="mx-auto max-w-reading py-[calc(var(--spacing-section)*0.4)]">
          <Motif className="mx-auto" />
          <p className="mx-auto mt-10 max-w-2xl font-display text-heading-lg text-balance text-[var(--color-text)]">
            {values.closing}
          </p>
          <span className="mt-10 inline-block eyebrow">Our Studio</span>
        </div>
      </section>

      {/* The Work: the introduction on the page grid, then the gallery
          across the full container, three equal 4:5 frames (one column on
          phones). The photographs are the studio's own portfolio; see
          `hideaway.gallery` in data/site.ts. */}
      <section
        id="work"
        className="relative scroll-mt-[var(--nav-height)] bg-[var(--color-background)] px-6 py-section-lg md:px-10"
      >
        <div className={`${grid} lg:items-end`}>
          <div className={leftCol}>
            <span className="eyebrow">The Work</span>
            <h2 className={`mt-5 max-w-[15ch] ${sectionHeading}`}>
              Artwork, in the studio's own frame.
            </h2>
          </div>
          <div className={`${rightCol} lg:pb-2`}>
            <p className="max-w-[38rem] text-body text-[var(--color-text-secondary)]">
              Hideaway by Tattoo Biz publishes its tattoo work and the life of the studio on
              Instagram.
            </p>
            <a
              href={hideaway.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block break-all font-display text-title text-[var(--color-text)] underline decoration-[var(--color-border-strong)] decoration-1 underline-offset-[0.2em] transition-colors duration-200 hover:text-[var(--color-primary)] hover:decoration-current sm:break-normal"
            >
              {hideaway.instagramHandle}
              <NewTab />
            </a>
          </div>
        </div>

        {gallery.length > 0 && (
          <ul className="mx-auto mt-8 grid max-w-page grid-cols-1 gap-5 sm:grid-cols-3 lg:mt-10 lg:gap-8">
            {gallery.map((photo) => (
              <li key={photo.src} className="relative aspect-[4/5] overflow-hidden bg-[var(--color-surface)]">
                <ResponsiveImage
                  src={photo.src}
                  sizes="(min-width: 1440px) 405px, (min-width: 640px) 31vw, calc(100vw - 48px)"
                  coverAspect={4 / 5}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: photo.position }}
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Appointment, as one compact centred stack: the two identities as
          one lockup, the heading, a quieter line under it, the one primary
          button (the site's solid green), then WhatsApp and Instagram as
          two quiet rows beneath it. Page-local rather than the shared PartnerCta,
          so the other partner pages are untouched. */}
      <section
        id="visit"
        className="relative scroll-mt-[var(--nav-height)] bg-[var(--color-background)] px-6 text-center md:px-10"
      >
        <div className="mx-auto max-w-page border-t border-[var(--color-divider)] py-section">
          <div className="flex items-center justify-center gap-5 md:gap-6">
            <div className="aspect-[13/5] w-28 shrink-0 overflow-hidden md:w-36">
              <img
                src={hideaway.logo}
                alt={hideaway.name}
                width={600}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_46%]"
              />
            </div>
            <span className="font-display-italic text-title text-[var(--color-text-muted)]">at</span>
            <Link to="/" aria-label="NOYA home" className="inline-flex h-6 items-center md:h-7">
              <ResponsiveImage
                src="/images/noya_logo.png"
                sizes="120px"
                alt="NOYA"
                className="h-full w-auto object-contain"
              />
            </Link>
          </div>

          <h2 className={`mx-auto mt-8 md:mt-10 ${sectionHeading}`}>
            {/* Two set lines, the break after the slash; screen readers hear
                "Visit Us or Book Your Appointment". */}
            <span className="block">
              Visit Us <span aria-hidden="true" className="text-[var(--color-text-muted)]">/</span>
              <span className="sr-only"> or</span>
            </span>
            <span className="block">Book Your Appointment</span>
          </h2>
          {/* Centred and balanced rather than justified: one short line that
              wraps in two on phones, where justifying stretched the first. */}
          <p className="mx-auto mt-4 max-w-xl text-center! text-balance! text-small font-semibold text-[var(--color-text-secondary)]">
            {booking.description}
          </p>

          <div className="mt-7">
            <SolidCta href={booking.whatsappHref} target="_blank" rel="noopener noreferrer">
              {booking.label}
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </SolidCta>
          </div>

          {/* The two ways to reach the studio, as quiet rows under the
              button: WhatsApp as icon, label and number in one link; then
              Instagram as icon and label, set as the site's uppercase text
              link with its outbound arrow. The Instagram glyph is the
              footer's; the WhatsApp glyph is drawn to match it (24-unit box,
              1.5 stroke). Each whole row is the link, with a tap area of at
              least 24px. */}
          <ul className="mt-6 flex flex-col items-center gap-2" aria-label="Contact Hideaway by Tattoo Biz">
            <li>
              <a
                href={booking.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 py-1.5 text-small font-semibold text-[var(--color-text-secondary)] transition-colors duration-200 hover:text-[var(--color-primary)]"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
                  <path d="M3.6 20.4l1.25-4.55A8.6 8.6 0 1 1 8.2 19.2z" />
                  <path
                    d="M9.05 7.9c.2-.4.42-.42.62-.42h.48c.17 0 .38.07.5.36l.68 1.62c.08.2.04.42-.1.58l-.5.6c-.12.13-.13.3-.04.46.6 1.02 1.43 1.85 2.45 2.45.16.09.33.08.46-.04l.6-.5c.16-.14.38-.18.58-.1l1.62.68c.29.12.36.33.36.5v.48c0 .2-.02.42-.42.62-.5.26-1.2.42-1.9.32-1.45-.21-3-1.13-4.2-2.33S8.29 11.5 8.08 10.05c-.1-.7.06-1.4.32-1.9z"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                <span className="text-[var(--color-text-muted)] transition-colors duration-200 group-hover:text-current">WhatsApp</span>
                <span className="tabular-nums text-[var(--color-text)] transition-colors duration-200 group-hover:text-current">
                  {booking.whatsappDisplay}
                </span>
                <NewTab />
              </a>
            </li>
            <li>
              <a
                href={hideaway.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 py-1.5 text-button font-semibold uppercase text-[var(--color-text-secondary)] transition-colors duration-200 hover:text-[var(--color-primary)]"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="shrink-0">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
                  <circle cx="12" cy="12" r="3.75" />
                  <circle cx="17.1" cy="6.9" r="0.6" fill="currentColor" stroke="none" />
                </svg>
                <span>Instagram</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-0.5">
                  ↗
                </span>
                <span className="sr-only">, {hideaway.instagramHandle} (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
