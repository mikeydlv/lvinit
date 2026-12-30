import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import {
  StoryPage,
  StoryLede,
  StorySection,
  StoryGallery,
} from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / SOUTHWEST: the North Expansion at Durango Casino &
// Resort, 6915 S. Durango Dr. Built by the LVINIT Daily Publisher (2026-12-30)
// from Local Radar primary assignment LR-DURANGO-CASINO-NORTH-EXPANSION.
//
// FACT DISCIPLINE (all read 2026-12-30):
// - PRIMARY: Durango's North Expansion page; Station Casinos blog (Oct 2025);
//   Red Rock Resorts Q3 2026 earnings call, Nov 3, 2026 (Motley Fool
//   transcript).
// - The call is the source for the Q3 2027 opening, the $430M cost (up from
//   $385M), bingo, keno, the diner and restaurants. It also confirms mini golf
//   (three courses), golf simulators, karaoke and arcade games, which Local
//   Radar had only seen in secondhand reports.
// - SUPPORTING: InterGame and World Casino News (Dec 29) for the topping out,
//   both working from contractor Suffolk's release (not readable, 403).
//   Nevada Globe (Oct 7) for the food hall closures.
// NOT CLAIMED: opening day, theater operator or screen count, restaurant names,
//   prices, hours, age rules, any committed hotel tower.
// IMAGERY: photoless hero, editorial cover. The inline photo is a crop of
//   Mikey's Life Time Durango drone photo (added to the repo 2026-12-03), which
//   shows the expansion across the 215. It isn't an image-library asset, so no
//   library usage applies.
// REFRESH: opening date, restaurant names, theater operator, age rules.
// ---------------------------------------------------------------------------

const PATH = "/guides/durango-casino-north-expansion-southwest-las-vegas";
const TITLE =
  "Bowling, Movies and a Country Bar: What's Being Built at Durango";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const listCls = "list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray";
const pCls = "text-body-lg text-lvinit-warmgray";

const SRC = {
  project: "https://durangoresort.com/north-expansion/",
  blog: "https://stationcasinosblog.com/2025/10/station-casinos-announces-durango-casino-resort-north-property-expansion/",
  call: "https://www.fool.com/earnings/call-transcripts/2026/11/04/red-rock-resorts-rrr-q3-2026-earnings-call-transcript/",
  intergame:
    "https://www.intergameonline.com/land-based-gaming/news/station-casinos-durango-resort-expansion-tops-out",
  wcn: "https://news.worldcasinodirectory.com/durango-casino-north-expansion-tops-out-with-400-new-slots-125971",
  globe:
    "https://thenevadaglobe.com/702times/durango-casino-closes-three-tenants-ahead-of-north-expansion/",
};

const meta: StoryMeta = {
  title: "Durango Casino Expansion: What's Coming and When | LVINIT",
  headline: TITLE,
  description:
    "Durango Casino's north expansion is due to open in the third quarter of 2027 with 36 bowling lanes, movie theaters, mini golf and Moonshine Flats. What's confirmed and what isn't.",
  path: PATH,
  datePublished: "2026-12-30",
  dateModified: "2026-12-30",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Durango Casino Expansion", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function DurangoNorthExpansionPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The frame is up on a 275,000-square-foot addition at Durango Casino & Resort. The company expects to open it in the third quarter of 2027.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on what's opening and being built nearby.",
        stories: [
          {
            name: "Life Time Durango",
            href: "/guides/life-time-durango-opening-southwest-las-vegas",
            category: "New & Noteworthy",
            dek: "What's inside the big new club across the beltway.",
          },
          {
            name: "Nevada's first standalone children's hospital",
            href: "/guides/nevada-first-standalone-childrens-hospital-southwest-las-vegas",
            category: "Growth & Development",
            dek: "Another major project under construction in the southwest.",
          },
          {
            name: "Southwest Las Vegas",
            href: "/neighborhoods/southwest-las-vegas",
            category: "Neighborhoods",
            dek: "Our full guide to the area, Durango corridor included.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about living near Durango?",
        body: "Some people want all of this five minutes away. Others want to be well clear of the traffic. Tell me which one you are and I'll give you a straight answer on where to look.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="If you've wondered what's going up next to Durango Casino, it's mostly places to go out. The addition will have a 36-lane bowling center, movie theaters, mini golf and a two-story country bar called Moonshine Flats. The contractor marked the last piece of the frame going up on December 28, and the company expects to open in the third quarter of 2027, so sometime from July through September."
      />

      <StoryGallery
        columns={1}
        images={[
          {
            src: "/images/durango-casino-north-expansion-construction-crane-southwest-las-vegas.webp",
            alt: "Drone view across the 215 Beltway of the Durango casino tower and sign, with a crane in front of the dark, open frame of the building under construction beside it, traffic at the interchange below, and part of a pool deck in the foreground.",
            caption:
              "The expansion going up beside the Durango tower, seen from across the 215. This is a close crop of an LVINIT drone photo from no later than early December, before the frame was finished.",
          },
        ]}
      />

      <StorySection heading="What's going in">
        <p className={pCls}>
          The new building is on the north end of the property, on the side
          facing the 215. Between{" "}
          <a href={SRC.project} className={extCls} target="_blank" rel="noopener noreferrer">
            Durango&rsquo;s project page
          </a>{" "}
          and the November earnings call from its parent company, Red Rock
          Resorts, this is the list so far:
        </p>
        <ul className={`mt-5 ${listCls}`}>
          <li>A 36-lane bowling center with a diner.</li>
          <li>
            Movie theaters. The company calls them &ldquo;luxury&rdquo; but
            hasn&rsquo;t named an operator.
          </li>
          <li>Mini golf, with three courses.</li>
          <li>Golf simulators, karaoke and arcade games.</li>
          <li>Moonshine Flats, for live country music and dancing.</li>
          <li>
            New restaurants. The company described two of them as a local Chinese
            favorite and an &ldquo;internationally acclaimed&rdquo; Italian
            restaurant, but didn&rsquo;t name either.
          </li>
          <li>More food hall counters.</li>
          <li>
            About 400 more slot machines, a bingo room and a keno lounge.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What is Moonshine Flats?">
        <p className={pCls}>
          It&rsquo;s a country bar and live music venue from San Diego, and this
          would be its first location in Las Vegas. Durango says it will take up
          29,000 square feet on two floors, with a large stage, a dance floor and
          several bars. There will also be an outdoor patio with games and a
          fireplace.
        </p>
      </StorySection>

      <StorySection heading="When it opens, and what changed">
        <p className={pCls}>
          Station Casinos announced the project in October 2025 at $385 million,
          with about 18 months of construction starting in January 2026. On the
          November 2026 call, the company put the cost at about $430 million and
          said the increase came from adding to the plan.
        </p>
        <p className={`mt-5 ${pCls}`}>
          You may still see the $385 million figure in this week&rsquo;s
          coverage. The $430 million number is the newer one, and it came from
          the company.
        </p>
        <p className={`mt-5 ${pCls}`}>
          With the frame finished, crews move on to closing in the building and
          then the interior. The company hasn&rsquo;t given an exact opening day.
        </p>
      </StorySection>

      <StorySection muted heading="If you go to Durango now">
        <p className={pCls}>
          The resort is open during construction. Durango says all of its
          existing amenities will stay open and parking is still free, but lane
          closures on the property can change. There&rsquo;s a construction map
          on the project page if you want to check before you drive over.
        </p>
        <p className={`mt-5 ${pCls}`}>
          The food hall has been changing too. In October, the{" "}
          <a href={SRC.globe} className={extCls} target="_blank" rel="noopener noreferrer">
            Nevada Globe reported
          </a>{" "}
          that Uncle Paulie&rsquo;s Deli had closed there, and that Yu-Or-Mi
          Sushi and Vesta Coffee Roasters would leave by November 10. That only
          covered their Durango locations.
        </p>
        <p className={`mt-5 ${pCls}`}>
          Traffic is the other thing to plan for. On the November call, Red Rock
          Resorts said work on the 215 interchanges near several of its casinos,
          Durango included, would get heavier toward the end of the year.
        </p>
      </StorySection>

      <StorySection heading="What we don't know yet">
        <ul className={listCls}>
          <li>The exact opening day, or whether everything opens at once.</li>
          <li>Who will run the movie theaters, and how many screens.</li>
          <li>The names of the new restaurants.</li>
          <li>Prices and hours.</li>
          <li>
            Age rules. If you have kids, that&rsquo;s the one to watch,
            especially for bowling and mini golf at night.
          </li>
        </ul>
        <p className={`mt-5 ${pCls}`}>
          There&rsquo;s also the question of a bigger hotel. Executives said they
          could add more rooms, meeting space and a spa at Durango someday, but
          they haven&rsquo;t decided to. It isn&rsquo;t part of this project.
        </p>
      </StorySection>

      <StorySection muted heading="What it means if you live nearby">
        <p className={pCls}>
          This gives the southwest a lot more to do at night without driving to
          the Strip, and much of it isn&rsquo;t gambling. It also puts more
          activity at an interchange that&rsquo;s already busy.{" "}
          <Link
            href="/guides/life-time-durango-opening-southwest-las-vegas"
            className={linkCls}
          >
            Life Time&rsquo;s new club
          </Link>{" "}
          is open on the other side of the beltway, and UnCommons is close by.
        </p>
        <p className={`mt-5 ${pCls}`}>
          If you don&rsquo;t want to wait until 2027 for bowling and mini golf,{" "}
          <Link href="/guides/henderson-sport-and-social" className={linkCls}>
            Henderson Sport &amp; Social
          </Link>{" "}
          has both, and our guide has prices and a video tour. For more on the
          area around Durango, start with our{" "}
          <Link
            href="/neighborhoods/southwest-las-vegas"
            className={linkCls}
          >
            Southwest Las Vegas guide
          </Link>
          .
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Durango Casino &amp; Resort</span>
            ,{" "}
            <a href={SRC.project} className={extCls} target="_blank" rel="noopener noreferrer">
              North Expansion project page
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Red Rock Resorts</span>,{" "}
            <a href={SRC.call} className={extCls} target="_blank" rel="noopener noreferrer">
              earnings call, Nov. 3, 2026 (transcript by The Motley Fool)
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Station Casinos</span>,{" "}
            <a href={SRC.blog} className={extCls} target="_blank" rel="noopener noreferrer">
              expansion announcement, October 2025
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">InterGame</span>,{" "}
            <a href={SRC.intergame} className={extCls} target="_blank" rel="noopener noreferrer">
              topping-out report, Dec. 29, 2026
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">World Casino News</span>,{" "}
            <a href={SRC.wcn} className={extCls} target="_blank" rel="noopener noreferrer">
              topping-out report with the Dec. 28 date
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Nevada Globe</span>,{" "}
            <a href={SRC.globe} className={extCls} target="_blank" rel="noopener noreferrer">
              food hall closures, October 2026
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
