import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// NEW & NOTEWORTHY / DOWNTOWN: LVMA: Grand Central Galleries, the Las Vegas
// Museum of Art's first space, 355 Promenade Place, Symphony Park. Built by the
// LVINIT Daily Publisher (2026-12-29) from Local Radar primary assignment
// LR-LVMA-GRAND-CENTRAL-GALLERIES-SYMPHONY-PARK.
//
// FACT DISCIPLINE (all read 2026-12-29):
// - PRIMARY: LVMA press release, Sept 28, 2026 (its URL says "march-2027"; the
//   headline and text say April 2027), LVMA home page and about page.
// - SUPPORTING: News 3 and KLAS via Yahoo, both Sept 28, 2026. KLAS is the
//   source for "vacant" (in September) and "across from the World Market
//   Center".
// NOT CLAIMED: opening day, admission, hours, parking, how long the first show
//   runs, construction progress. The about page says the gallery broke ground
//   in 2026 and that the main building breaks ground in 2027. Kere designed
//   the main building only; LGA Architecture designed the gallery.
// IMAGERY: no first-party photo of Symphony Park exists. Photoless hero,
//   editorial cover. No image-library usage applies.
// REFRESH: when an opening day, ticket prices or hours are announced, and when
//   the main building breaks ground.
// ---------------------------------------------------------------------------

const PATH =
  "/guides/las-vegas-museum-of-art-grand-central-galleries-symphony-park";
const TITLE =
  "Las Vegas Is Getting an Art Museum. Its First Gallery Opens in April";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const listCls = "list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray";
const pCls = "text-body-lg text-lvinit-warmgray";

const SRC = {
  release: "https://www.lvma.art/news/grand-central-galleries-to-open-march-2027/",
  about: "https://www.lvma.art/about/",
  home: "https://www.lvma.art/",
  news3:
    "https://news3lv.com/news/local/las-vegas-museum-of-art-lvma-new-downtown-exhibition-space-symphony-park-monet-exhibitions-artwork-nevada",
  klas: "https://www.yahoo.com/news/articles/grand-central-galleries-opening-april-224607840.html",
};

const meta: StoryMeta = {
  title: "Las Vegas Museum of Art: Downtown Gallery Opens April 2027 | LVINIT",
  headline: TITLE,
  description:
    "The Las Vegas Museum of Art plans to open Grand Central Galleries in Symphony Park in April 2027, starting with a Monet show. Where it is, what's inside, and when the main museum follows.",
  path: PATH,
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Las Vegas Museum of Art", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

const COMPARE = [
  {
    name: "Grand Central Galleries",
    rows: [
      ["Opening", "April 2027"],
      ["Where", "355 Promenade Place"],
      ["Size", "15,000 square feet"],
      ["Designed by", "LGA Architecture"],
    ],
  },
  {
    name: "The main museum",
    rows: [
      ["Opening", "2029"],
      ["Where", "South City Parkway, in Symphony Park"],
      ["Size", "60,000 square feet"],
      ["Designed by", "Francis Kéré, with SOM as architect of record"],
    ],
  },
];

export default function LasVegasMuseumOfArtPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "New & Noteworthy",
        headline: TITLE,
        subheadline:
          "Grand Central Galleries is planned for Symphony Park, with Monet up first. The main museum is due in 2029.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on what's changing downtown.",
        stories: [
          {
            name: "The Neon Museum Move",
            href: "/guides/neon-museum-moving-main-street-stewart-downtown-las-vegas",
            category: "Growth & Development",
            dek: "The plan to bring the Boneyard to Main and Stewart.",
          },
          {
            name: "THIRD Street Arts Campus",
            href: "/guides/third-street-arts-campus-downtown-las-vegas",
            category: "Growth & Development",
            dek: "The old downtown movie theater is set to become a performing arts venue.",
          },
          {
            name: "Downtown & the Arts District",
            href: "/neighborhoods/downtown-arts-district",
            category: "Neighborhoods",
            dek: "Our guide to living in and around downtown Las Vegas.",
          },
        ],
      }}
      ctas={{
        heading: "Curious about living downtown?",
        body: "If you want a straight answer about what it's like to live near Symphony Park or the Arts District, ask me.",
      }}
    >
      <StoryLede
        kicker="New & Noteworthy"
        lead="You should be able to see a Monet show in downtown Las Vegas this spring. The Las Vegas Museum of Art plans to open its first space, called Grand Central Galleries, in Symphony Park in April 2027. The museum's main building is a separate project that's scheduled to open two years later."
      />

      <StorySection heading="Where it is">
        <p className={pCls}>
          The address is 355 Promenade Place, just off Grand Central Parkway and
          across from the World Market Center. KLAS toured the space at a preview
          event on September 28, when it was still empty. The museum lists the
          gallery&rsquo;s groundbreaking as a 2026 milestone, but we
          haven&rsquo;t found a recent update on how far along the work is.
        </p>
      </StorySection>

      <StorySection muted heading="The first show is about Monet">
        <p className={pCls}>
          It&rsquo;s called{" "}
          <em>
            A Shared Light: Monet, Impressionism, and the American Landscape
          </em>
          , and it will have nearly 60 works. Along with Claude Monet, the museum
          names Paul Cézanne, Pierre-Auguste Renoir, John Singer Sargent and James
          McNeill Whistler.
        </p>
        <p className={`mt-5 ${pCls}`}>
          The show follows how Monet&rsquo;s ideas reached American painters, and
          what happened when they applied them to places like the New England
          coast and California. The museum hasn&rsquo;t said how many of the
          works are by Monet himself.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Two curators from the Los Angeles County Museum of Art, or LACMA,
          organized it. That partnership is a big part of how the new museum will
          work. LACMA has a collection of 155,000 objects, and the Las Vegas
          museum plans to draw on it for its exhibitions.
        </p>
      </StorySection>

      <StorySection heading="What else will be inside">
        <ul className={listCls}>
          <li>
            A 2,616-square-foot climate-controlled gallery for all kinds of art.
          </li>
          <li>
            A 3,800-square-foot room for large installations, video and
            experimental work.
          </li>
          <li>
            Drop-in art classes led by instructors, for students from
            kindergarten through college.
          </li>
          <li>
            A bookstore that will also host author events and workshops.
          </li>
          <li>Models and renderings of the main museum.</li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          The two exhibition rooms add up to about 6,400 square feet, so expect
          something you can see in one visit, not a place to spend the whole day.
          Staff offices take up some of the rest.
        </p>
      </StorySection>

      <StorySection muted heading="How it fits with the main museum">
        <p className={pCls}>
          These are two buildings near each other, and it&rsquo;s easy to mix
          them up.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {COMPARE.map((c) => (
            <div key={c.name} className="border-t-2 border-lvinit-blue pt-4">
              <h3 className="text-body-lg font-semibold text-lvinit-black">
                {c.name}
              </h3>
              <dl className="mt-4 space-y-3">
                {c.rows.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-body font-semibold text-lvinit-black">
                      {label}
                    </dt>
                    <dd className="text-body text-lvinit-warmgray">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className={`mt-8 ${pCls}`}>
          The museum says Grand Central Galleries is permanent. It&rsquo;s meant
          to stay open as a second location after the main building is finished.
        </p>
        <p className={`mt-5 ${pCls}`}>
          The main building is further off. The museum&rsquo;s timeline has
          construction starting in 2027. As of September, it had raised more than
          half of its $200 million campaign goal, so there was still a lot of
          money to find. The city granted the 1.5-acre site in 2023.
        </p>
      </StorySection>

      <StorySection heading="What we don't know yet">
        <p className={pCls}>
          If you&rsquo;re planning a visit, these details are still missing:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>The exact opening day in April.</li>
          <li>
            What it costs to get in, and whether locals will get a discount.
          </li>
          <li>Hours and parking.</li>
          <li>How long the Monet show will be up.</li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          The museum has an email signup on{" "}
          <a href={SRC.home} className={extCls} target="_blank" rel="noopener noreferrer">
            its website
          </a>
          , which is probably the easiest way to hear when those are announced.
        </p>
      </StorySection>

      <StorySection muted heading="Why it matters if you live here">
        <p className={pCls}>
          The museum says school tours, artist talks and family days will start in
          2027 with this gallery. That gives families and students something to
          use well before the main building is done.
        </p>
        <p className={`mt-5 ${pCls}`}>
          It&rsquo;s also one of several arts projects planned for downtown. The
          Neon Museum{" "}
          <Link
            href="/guides/neon-museum-moving-main-street-stewart-downtown-las-vegas"
            className={linkCls}
          >
            wants to move to Main Street and Stewart Avenue
          </Link>
          , and a nonprofit is{" "}
          <Link
            href="/guides/third-street-arts-campus-downtown-las-vegas"
            className={linkCls}
          >
            turning the old Third Street movie theater into a performing arts
            venue
          </Link>
          . Of the three, this gallery has the nearest opening date.
        </p>
        <p className={`mt-5 ${pCls}`}>
          If you&rsquo;re thinking about living close to all of this, our{" "}
          <Link
            href="/neighborhoods/downtown-arts-district"
            className={linkCls}
          >
            Downtown and Arts District guide
          </Link>{" "}
          covers what the area is like day to day.
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Las Vegas Museum of Art</span>,{" "}
            <a href={SRC.release} className={extCls} target="_blank" rel="noopener noreferrer">
              Grand Central Galleries press release, Sept. 28, 2026
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Las Vegas Museum of Art</span>,{" "}
            <a href={SRC.about} className={extCls} target="_blank" rel="noopener noreferrer">
              about page and project timeline
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News 3 / KSNV</span>,{" "}
            <a href={SRC.news3} className={extCls} target="_blank" rel="noopener noreferrer">
              downtown exhibition space report, Sept. 28, 2026
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">KLAS, via Yahoo News</span>,{" "}
            <a href={SRC.klas} className={extCls} target="_blank" rel="noopener noreferrer">
              gallery preview, Sept. 28, 2026
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
