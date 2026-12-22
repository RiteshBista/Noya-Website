import { useState } from "react";
import PageHero from "../components/PageHero";
import Seo from "../components/Seo";
import ReserveCta from "../components/ReserveCta";
import { contact, pageSeo } from "../data/site";

import ResponsiveImage from "../components/ResponsiveImage";
import InlineVideo from "../components/InlineVideo";
import EdgeCarousel from "../components/EdgeCarousel";
// Cultural performances and course meals alternate in the existing carousel.
const eventGallery = [
  { src: "/images/masked-dance-courtyard-dusk.jpg", alt: "A masked dancer in a gold costume performing in NOYA's courtyard at dusk", title: "Indra Jatra Celebration at NOYA" },
  { src: "/images/dinner-course-fish-citrus-salad.jpg", alt: "A plated dinner course at NOYA: seared fish on a golden sauce, with salad served in a hollowed orange", title: "Course Meals at NOYA" },
  { src: "/images/masked-dance-gold-costume-courtyard.jpg", alt: "A masked dance performed for guests in NOYA's courtyard", title: "Indra Jatra Celebration at NOYA" },
  { src: "/images/dinner-dessert-tart-creme-brulee.jpg", alt: "A dessert course at NOYA: lattice tart with fresh berries beside creme brulee", title: "Course Meals at NOYA" },
  { src: "/images/masked-dancer-blue-costume-garland.jpg", alt: "A masked dancer in ceremonial dress performing in NOYA's courtyard, accompanied by musicians", title: "Indra Jatra Celebration at NOYA" },
  { src: "/images/dumplings-syringe-tableside.jpg", alt: "Dumplings finished tableside at NOYA", title: "Course Meals at NOYA" },
  { src: "/images/masked-dance-before-seated-child-red-scarves.jpg", alt: "A masked dancer performing before a child seated in ceremonial dress in NOYA's courtyard", title: "Indra Jatra Celebration at NOYA" },
];

const joblyPhotos = [
  { src: "/images/evening-gathering-guests-smiling.jpg", alt: "Jobly Rhodes with a guest at an evening gathering at NOYA", position: "50% 50%" },
  { src: "/images/evening-gathering-guests-in-courtyard.jpg", alt: "Three men together at an evening gathering in NOYA's courtyard", position: "50% 25%" },
  { src: "/images/evening-gathering-guests-by-the-bar.jpg", alt: "Visitors gathering in NOYA's courtyard beside the lit bar", position: "48% 25%" },
  { src: "/images/evening-gathering-guests-conversation.jpg", alt: "Two visitors in conversation beside NOYA's turquoise courtyard wall", position: "50% 25%" },
];

const galleryItems = eventGallery.map(({ src, alt, title }) => ({ image: src, alt, title }));

/**
 * The gallery as a strip that runs off the right edge and drifts slowly on
 * its own, looping (see EdgeCarousel); visitors can scroll or swipe it, and
 * the counter tracks the photograph at the content margin.
 */
function EventGallery() {
  const [index, setIndex] = useState(0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <section id="gallery" className="relative bg-[var(--color-background-secondary)] border-y border-[var(--color-border)] py-section overflow-x-clip">
      <div className="px-6 md:px-10 mx-auto max-w-wide">
        <div className="mb-10 md:mb-12 flex items-end justify-between gap-6">
          <span className="eyebrow">Gallery</span>
          <span className="text-label tabular-nums tracking-[0.12em] text-[var(--color-text-secondary)]" aria-hidden="true">
            {pad(index + 1)} / {pad(galleryItems.length)}
          </span>
        </div>
        {/* Six photographs from gatherings at the house — every one a real
            NOYA image, none repeating a photo elsewhere on the page. */}
        {/* Every card one width: 4:5, the phone card's shape and the
            closest to these mostly portrait photographs. */}
        <EdgeCarousel id="event-gallery-carousel" label="Photographs from gatherings at NOYA" items={galleryItems} onIndexChange={setIndex} aspect={4 / 5} />
      </div>
    </section>
  );
}

export default function Events() {
  return (
    <>
      <Seo {...pageSeo.events} />
      <PageHero
        eyebrow="Events at NOYA"
        title="A House Alive With Ideas"
        subtitle="Occasional gatherings, hosted at house scale in Gairidhara, Kathmandu."
        // Video only, no poster or still image (client request). Until the
        // first frame arrives the hero shows PageHero's dark background.
        videoSrc="/videos/kumari.mp4"
        // kumari.mp4 is 720×1280 portrait, so on landscape screens only a
        // band of each frame shows. Sampled across the loop, a band ~30%
        // from the top keeps faces and the procession in frame better than
        // dead centre (backs/torsos). Phones see nearly the whole frame.
        videoClassName="object-[50%_30%]"
        controls
        scrim="strong"
      />

      <section id="setting" className="relative bg-[var(--color-background)] py-section px-6 md:px-10">
        <div className="mx-auto max-w-page grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-7">
            <span className="eyebrow">Sofar Sound</span>
            <h2 className="mt-4 font-display text-heading text-[var(--color-text)]">
              Where Ideas Find a Place to Gather
            </h2>
            <p className="mt-6 text-body text-[var(--color-text-secondary)] max-w-2xl">
              Sofar Sounds is a global live music movement that transforms intimate and unexpected spaces into unique concert venues, bringing audiences closer to emerging and established musical talent. Over the years, Sofar has hosted performances by internationally recognised artists, including Ed Sheeran, Bastille, Leon Bridges and Hozier, before many reached global stardom.
            </p>
            <p className="mt-4 text-body text-[var(--color-text-secondary)] max-w-2xl">
              NOYA was delighted to host a Sofar Sounds evening, bringing this celebrated international music experience into its historic neo-classical surroundings. The event beautifully blended music, art, heritage and community, creating an intimate atmosphere where artists and audiences connected through the shared love of live music. A memorable evening celebrating creativity and culture in an extraordinary setting.
            </p>
          </div>
          {/* Phone footage (464×832, portrait), so it stays small, near its
              native width, in its own 9:16 frame: a 4:5 frame cut away the
              top and bottom 15% (the guitarist's head room and the floor
              where the audience sits). */}
          <figure className="md:col-span-5 w-full max-w-[320px] mx-auto md:mx-0 md:justify-self-end">
            <div className="relative aspect-[9/16] overflow-hidden bg-[var(--color-background-dark)]">
              <InlineVideo
                src="/videos/courtyard-acoustic-set.mp4"
                poster="/images/courtyard-acoustic-set-poster.jpg"
                label="A guitarist playing an acoustic set in NOYA's courtyard, filmed from above the audience"
                className="absolute inset-0 h-full w-full object-cover"
                // Has its original AAC stereo track (the performance itself).
                sound
              />
            </div>
            <figcaption className="mt-3 text-small text-[var(--color-text-secondary)]">
              An acoustic set in the courtyard.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="gatherings" className="relative bg-[var(--color-background-secondary)] border-y border-[var(--color-border)] py-section px-6 md:px-10 lg:flex lg:min-h-[calc(100dvh-var(--nav-height,76px))] lg:flex-col lg:py-8">
        <div className="mx-auto w-full max-w-page lg:flex lg:flex-1 lg:flex-col">
          <div className="mb-8 grid grid-cols-1 gap-6 md:gap-8 lg:mb-6 lg:grid-cols-5 lg:items-start lg:gap-12">
            <div className="lg:col-span-2">
              <span className="eyebrow">Guests</span>
              <h2 className="mt-4 max-w-[15ch] font-display text-heading text-[var(--color-text)]">
                Jonty Rhodes' First Visit to Nepal Before NPL
              </h2>
            </div>
            <div className="w-full space-y-4 text-body leading-relaxed text-[var(--color-text-secondary)] lg:col-span-3">
              <p>
                NOYA was honoured to host a spectacular gathering celebrating the rise of Nepalese cricketing stars, bringing together two distinguished names in international cricket: Jonty Rhodes, the legendary South African cricketer widely regarded as one of the greatest fielders in the history of the game, and Ryan Maron, an internationally respected high-performance cricket coach who has worked with the West Indies and Afghanistan national teams. Ryan is also the founder of the Cricket School of Excellence and has played an important role in developing young cricketing talent internationally.
              </p>
              <p>
                The event, part of the Rise of the Cricketing Stars initiative, was a memorable celebration of sporting excellence, inspiration and the future of cricket in Nepal. NOYA was delighted to provide its distinctive heritage setting for this prestigious gathering, bringing together sporting legends, cricket enthusiasts and prominent personalities for a remarkable occasion.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:gap-5 lg:gap-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:h-[clamp(360px,30vw,440px)] lg:grid-cols-[1.2fr_1fr] lg:gap-6">
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-background-dark)] sm:col-span-2 lg:col-span-1 lg:aspect-auto">
                <ResponsiveImage
                  src={joblyPhotos[0].src}
                  sizes="(min-width: 1280px) 760px, (min-width: 1024px) 65vw, 100vw"
                  alt={joblyPhotos[0].alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: joblyPhotos[0].position }}
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-background-dark)] sm:col-span-2 sm:aspect-[3/2] lg:col-span-1 lg:aspect-auto">
                <ResponsiveImage
                  src={joblyPhotos[1].src}
                  sizes="(min-width: 1280px) 520px, (min-width: 1024px) 45vw, 100vw"
                  alt={joblyPhotos[1].alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: joblyPhotos[1].position }}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-2 lg:gap-6">
              {joblyPhotos.slice(2).map((photo) => (
                <div key={photo.src} className="relative aspect-[4/3] overflow-hidden bg-[var(--color-background-dark)] sm:aspect-[3/2]">
                  <ResponsiveImage
                    src={photo.src}
                    sizes="(min-width: 1280px) 420px, (min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    alt={photo.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: photo.position }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="celebrations" className="relative bg-[var(--color-background)] py-section px-6 md:px-10">
        <div className="mx-auto w-full max-w-page">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
            {/* The courtyard itself, by day: one of the spaces the text
                offers (its night photograph now opens the page as the hero).
                A wide frame in the wider column. */}
            <div className="md:col-span-7">
              <div className="relative aspect-[3/2] overflow-hidden bg-[var(--color-background-dark)]">
                <ResponsiveImage
                  src="/images/courtyard.jpg"
                  sizes="(min-width: 1280px) 720px, (min-width: 768px) 58vw, 100vw"
                  coverAspect={3 / 2}
                  alt="NOYA's courtyard by day: cushioned chairs and a glass table among plants under a glasshouse roof"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-5">
              <span className="eyebrow">Spaces</span>
              <h2 className="mt-4 font-display text-heading text-[var(--color-text)]">
                The courtyard, the library, the drawing room.
              </h2>
              <p className="mt-6 text-body text-[var(--color-text-secondary)] max-w-md">
                Depending on the season and the size of the gathering, NOYA can offer the courtyard, the library bar, or the drawing room. Each keeps its own atmosphere rather than
                being converted for the occasion.
              </p>
            </div>
          </div>
        </div>
      </section>

      <EventGallery />

      {/* The gallery above already ends on its own border and tone. */}
      <ReserveCta
        id="enquire"
        eyebrow="Enquire"
        heading="Ask what's upcoming."
        action={{ label: "Send an Enquiry", to: "/reserve" }}
        divider={false}
      >
        Write to {" "}
        <a
          href={contact.emailHref}
          className="text-[var(--color-text)] underline decoration-1 underline-offset-4 decoration-[var(--color-border)] hover:text-[var(--color-primary)] hover:decoration-current transition-colors"
        >
          {contact.email}
        </a>
      </ReserveCta>
    </>
  );
}
