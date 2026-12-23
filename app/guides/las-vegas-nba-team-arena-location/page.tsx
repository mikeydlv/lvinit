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
// GROWTH & DEVELOPMENT / THE STRIP: where the Las Vegas NBA team's arena could
// go. Built by the LVINIT Daily Publisher (2026-12-23) from Local Radar primary
// assignment LR-NBA-LAS-VEGAS-EXPANSION-TEAM-ARENA-SITE (forDate 2026-12-23).
//
// FACT DISCIPLINE (read 2026-12-23 unless noted):
// - PRIMARY: NBA release and NBA.com story, Dec 22, 2026 (unanimous vote,
//   31st team, 2029-30 start, Lauries build a new arena, $10.5B + $2.5B).
// - SITES: the Review-Journal's own site returned 403 to this run. Its Dec 22
//   vote story was read in syndication (Guam Daily Post, Hawaii
//   Tribune-Herald). Its FAQ (Wild Wild West, Bali Hai, the owner disclosure)
//   was read by Local Radar on Dec 22 and is attributed.
// - News 3 (Dec 16, Oct 13, Jun 29, and the Tropicana road story), Fox5
//   (Oct 12, Dec 22), Nevada Independent (Sept 24), Casino.org / Vital Vegas.
// - CITY vs COUNTY: the Siegel lot's county jurisdiction comes from the staff
//   report behind LVINIT's Dec 5 article; AREA15 in Ward 3 is per Fox5.
// OMITTED / NOT CLAIMED: any chosen site; exact parcels east of the Boulevard
//   (reports differ, and whether the Siegel lot is included is unconfirmed);
//   capacity or design of the team's arena; team name; whether public money
//   will be used; any home-price effect.
// IMAGERY: no first-party photo of the north Strip sites exists and no morning
//   media was added, so the hero is photoless and the card uses a generated
//   editorial cover. One inline library photo shows T-Mobile Arena and the
//   south Strip; it was already a hero elsewhere, so it is inline only.
//   node scripts/generate-guide-cover.mjs --slug las-vegas-nba-team-arena-location \
//     --category "Local Feature" --subject "NBA Arena" \
//     --out las-vegas-nba-arena-location-editorial-cover.webp
// UPDATE this page when the arena site is announced.
// ---------------------------------------------------------------------------

const PATH = "/guides/las-vegas-nba-team-arena-location";
const TITLE = "Las Vegas Is Getting an NBA Team. Where Will the Arena Go?";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const SRC = {
  nbaRelease:
    "https://www.nba.com/news/nba-board-of-governors-awards-las-vegas-expansion-team-to-nancy-and-bill-laurie",
  nbaStory:
    "https://www.nba.com/news/nba-awards-expansion-franchise-to-las-vegas-which-will-join-for-2029-30-season",
  rjVote:
    "https://www.reviewjournal.com/sports/nba/nothing-but-net-nba-owners-approve-las-vegas-expansion-walton-laurie-groups-13b-bid-okd-3930313/",
  rjFaq:
    "https://www.reviewjournal.com/sports/nba/nba-las-vegas-expansion-faq-the-latest-now-that-the-team-is-official-3930335/",
  news3North:
    "https://news3lv.com/news/local/resorts-world-fontainebleau-north-strip-sites-emerge-as-top-las-vegas-nba-contenders",
  news3Area15:
    "https://news3lv.com/news/local/las-vegas-leaders-weigh-area15-proposal-as-nba-arena-site-competition-heats-up",
  news3Diamond:
    "https://news3lv.com/news/local/las-vegas-nba-diamond-arena-acquires-land-south-end-strip-mandalay-bay-sports-development-entertainment",
  news3Road:
    "https://news3lv.com/news/local/diamond-arena-group-vows-to-build-tropicana-strip-road-even-if-nba-site-isnt-chosen",
  fox5Area15:
    "https://www.fox5vegas.com/2026/10/12/las-vegas-mayor-backs-proposed-nba-arena-site-near-area15/",
  fox5Paradise:
    "https://www.fox5vegas.com/2026/12/22/paradise-park-unveils-plans-proposed-nba-arena-las-vegas/",
  fox5Award:
    "https://www.fox5vegas.com/2026/12/22/nba-awards-las-vegas-expansion-team-walmart-heiress-husband/",
  indy:
    "https://thenevadaindependent.com/article/north-or-south-civil-war-brewing-over-nba-arena-on-las-vegas-strip/",
  casinoRw:
    "https://casino.org/news/resorts-world-is-the-best-vegas-spot-for-nba-arena-says-resorts-world",
  vital:
    "https://www.casino.org/vitalvegas/its-official-official-las-vegas-gets-nba-team/",
};

const meta: StoryMeta = {
  title: "Las Vegas NBA Arena Location: The Sites in Play | LVINIT",
  headline: TITLE,
  description:
    "The NBA awarded Las Vegas a team that starts in 2029-30, but no arena site has been named. The two north Strip favorites, the other sites in play, and what each would mean for locals.",
  path: PATH,
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Las Vegas NBA arena location", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

const others = [
  {
    label: "Next to AREA15",
    value:
      "About 50 acres between AREA15 and Palace Station, just west of I-15. The mayor and the area's councilwoman have both written letters backing it.",
  },
  {
    label: "Diamond Arena",
    value:
      "A proposed 21,212-seat arena at Las Vegas Boulevard and Four Seasons Drive, across from Mandalay Bay. Its backers say they own the whole site.",
  },
  {
    label: "Paradise Park",
    value:
      "A 26-acre district proposed at Flamingo and Paradise roads, about two blocks east of the Strip. It was unveiled this week.",
  },
  {
    label: "Wild Wild West and Bali Hai",
    value:
      "The Review-Journal also lists Red Rock Resorts' land on Tropicana Avenue west of I-15, and the Bali Hai Golf Club on the south Strip.",
  },
];

export default function NbaArenaLocationPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The league made it official on Dec. 22: Las Vegas gets the NBA's 31st team, starting in the 2029-30 season, and its owners have to build a new arena. They haven't said where. Here are the sites in play and what each one would mean if you live here.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on the land and roads around these sites.",
        stories: [
          {
            name: "The Lot by the Convention Center",
            href: "/guides/las-vegas-convention-center-lot-outdoor-events-siegel",
            category: "Local Feature",
            dek: "The north Strip lot across from Resorts World that was just approved for outdoor events.",
          },
          {
            name: "Pacific Place",
            href: "/guides/pacific-place-resort-spring-mountain-road-chinatown-las-vegas",
            category: "Local Feature",
            dek: "A 65-story resort planned at Spring Mountain and I-15, first approved in 2007.",
          },
          {
            name: "Vegas Loop Downtown",
            href: "/guides/vegas-loop-downtown-las-vegas-tunnel-expansion",
            category: "Local Feature",
            dek: "Where the tunnels between the Strip and downtown could run next.",
          },
        ],
      }}
      ctas={{
        heading: "Wondering what this means for where you live?",
        body:
          "If you're trying to figure out which part of the valley fits you, or what's being built near a place you like, ask me. I'll tell you what's known and what isn't.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="Las Vegas has an NBA team. It doesn't have a name yet, and nobody has said where it will play. NBA owners voted unanimously on Tuesday to award the team to a group led by Nancy and Bill Laurie, and the league says the Lauries will build a new arena here as part of the deal. Two pieces of land on the north Strip are the reported favorites. For most of us, that location will matter more day to day than the team's record."
      />

      <StorySection heading="What's official, and what isn't">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Official:</span> the team, the
            owners and the 2029-30 start. NBA.com puts the bid at $13 billion:
            a $10.5 billion expansion fee and $2.5 billion for the arena.
          </li>
          <li>
            <span className="text-lvinit-black">Not announced:</span> the
            arena&rsquo;s location, its size or design, when construction
            starts, and the team&rsquo;s name.
          </li>
          <li>
            <span className="text-lvinit-black">The clock:</span> the season
            starts in about 33 months. By then the group has to lock down a
            site, design the building and finish it, the Review-Journal notes.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          As of Dec. 23, I couldn&rsquo;t find an announcement from the owners
          or the league naming a site. I&rsquo;ll update this page when there
          is one.
        </p>
      </StorySection>

      <StorySection muted heading="The two north Strip favorites">
        <p className="text-body-lg text-lvinit-warmgray">
          The Review-Journal and News 3 both put the same two spots at the top.
          They face each other across Las Vegas Boulevard.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          <span className="font-semibold text-lvinit-black">
            The land at Resorts World.
          </span>{" "}
          The resort has more than 40 undeveloped acres and has openly pitched
          them for an arena. Its case is that the parking, utilities and roads
          are already there, and that people could come and go from Sammy Davis
          Jr. Drive behind the property as well as from the Strip.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          <span className="font-semibold text-lvinit-black">
            The land across the street.
          </span>{" "}
          This is vacant ground near the convention center&rsquo;s West Hall.
          The Review-Journal says it has several owners, including
          Fontainebleau, developer Brett Torino and the Siegel Group. The
          Vital Vegas blog says a source involved in the deal expects the arena
          to land here, on the old Riviera site. That&rsquo;s one unnamed
          source, and the blog itself says there are plenty of other
          contenders.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If the Siegel name sounds familiar, the company just got approval to
          hold{" "}
          <Link
            href="/guides/las-vegas-convention-center-lot-outdoor-events-siegel"
            className={linkCls}
          >
            outdoor events on its lot at Convention Center Drive
          </Link>
          . I haven&rsquo;t been able to confirm whether that lot is part of
          the arena land.
        </p>
      </StorySection>

      <StorySection heading="The other sites still in play">
        <p className="text-body-lg text-lvinit-warmgray">
          More than a dozen sites have been floated over the past year, and the
          owners could still pick something else. These are the ones that keep
          coming up:
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {others.map((o) => (
            <div key={o.label} className="border-t-2 border-lvinit-blue pt-4">
              <p className="text-body font-semibold text-lvinit-black">{o.label}</p>
              <p className="mt-1 text-body text-lvinit-warmgray">{o.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-body-lg text-lvinit-warmgray">
          One place that has dropped off the list is T-Mobile Arena. It was the
          early favorite, but News 3 reported last week that it&rsquo;s no
          longer among the leading options.
        </p>
      </StorySection>

      <StoryGallery
        columns={1}
        images={[
          {
            src: "/images/editorial/las-vegas-strip-i15-high-rise-window-view.jpg",
            alt: "High-rise window view of I-15 traffic beside the south Las Vegas Strip, with the white roof of T-Mobile Arena in front of New York-New York, Excalibur and the Luxor pyramid.",
            label: "The south Strip",
            caption:
              "I-15 and the south Strip in August 2026. The low white roof near the center is T-Mobile Arena. This isn't one of the north Strip sites.",
          },
        ]}
      />

      <StorySection muted heading="North or south: why it matters if you live here">
        <p className="text-body-lg text-lvinit-warmgray">
          The south Strip already has the sports traffic. T-Mobile Arena,
          Allegiant Stadium and Michelob Ultra Arena are all down there, and
          the A&rsquo;s ballpark is due to join them in 2028. If you use I-15
          or Tropicana on an event night, you already plan around it.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          A north Strip arena would spread that out. It would also bring about
          41 regular-season home games a year, plus concerts, to a stretch that
          now gets its biggest crowds from conventions. If you take Sahara or
          Desert Inn across the valley, or work near the convention center,
          you&rsquo;d want to know when a big trade show and a home game land
          on the same day.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The AREA15 site would put those crowds on the other side of the
          freeway, near Sahara and Rancho. Diamond Arena would
          add to the cluster by Mandalay Bay. Its backers also want to build a
          new road near Tropicana and the Strip with help from state funding,
          and they told News 3 they&rsquo;ll build it wherever the arena goes.
          The county said those talks are on pause until a site is picked.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Mayor Shelley Berkley said Dec. 17 that she&rsquo;d like the arena on
          the north side of the Strip because it would send business to Fremont
          Street and the{" "}
          <Link href="/neighborhoods/downtown-arts-district" className={linkCls}>
            Arts District
          </Link>
          . Maybe. Both are still a ride away from Resorts World, so how people
          get between them would matter a lot. That&rsquo;s where plans like
          the{" "}
          <Link
            href="/guides/vegas-loop-downtown-las-vegas-tunnel-expansion"
            className={linkCls}
          >
            Vegas Loop&rsquo;s downtown extension
          </Link>{" "}
          come in.
        </p>
      </StorySection>

      <StorySection heading="Most of the Strip isn't in the City of Las Vegas">
        <p className="text-body-lg text-lvinit-warmgray">
          This trips up a lot of newcomers. The north Strip land around
          Resorts World and the convention center is in unincorporated Clark
          County. So an arena there would go through the county commission, not
          city hall, and the mayor&rsquo;s preference is just that.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The AREA15 land is different. It&rsquo;s inside city limits, and
          Berkley told News 3 in October that she thinks at least one Las Vegas
          team should actually be in the city. The developer&rsquo;s pitch says
          $140 million in economic incentives is already authorized for that
          site, Fox5 reported.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          That raises the question a lot of people will ask: will taxpayers pay
          for any of this? I don&rsquo;t know yet. The NBA says the Lauries
          will build the arena. I found nothing that says whether they&rsquo;ll
          ask for tax breaks, road money or a special district. Wherever it
          goes, watch the public agendas for that.
        </p>
      </StorySection>

      <StorySection muted heading="My take">
        <p className="text-body-lg text-lvinit-warmgray">
          The north Strip looks like the smart guess, and it&rsquo;s still a
          guess. I wouldn&rsquo;t buy, rent or sign a lease anywhere because of
          an arena that doesn&rsquo;t have an address. This town has a long
          list of announced projects that never got built, and{" "}
          <Link
            href="/guides/pacific-place-resort-spring-mountain-road-chinatown-las-vegas"
            className={linkCls}
          >
            some have been waiting since 2007
          </Link>
          . This one has a league deadline behind it, which helps.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The next real news will be the site announcement, then a zoning
          application that has to deal with traffic. That second one is where
          the real details will be. If you&rsquo;re new and still learning how
          the valley fits together, start with the{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>
          .
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          And if you&rsquo;re out tonight, Wednesday, Dec. 23, marquees are set
          to light up with a &ldquo;Game on&rdquo; message: 4:30 to 5:30 p.m.
          on the Strip and 6 to 7 p.m. downtown, Fox5 reports.
        </p>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">NBA</span>,{" "}
            <a href={SRC.nbaRelease} className={extCls} target="_blank" rel="noopener noreferrer">
              announcement of the Las Vegas team
            </a>{" "}
            and{" "}
            <a href={SRC.nbaStory} className={extCls} target="_blank" rel="noopener noreferrer">
              NBA.com story
            </a>
            , Dec. 22, 2026
          </li>
          <li>
            <span className="text-lvinit-black">Las Vegas Review-Journal</span>,{" "}
            <a href={SRC.rjVote} className={extCls} target="_blank" rel="noopener noreferrer">
              owners approve expansion
            </a>{" "}
            and{" "}
            <a href={SRC.rjFaq} className={extCls} target="_blank" rel="noopener noreferrer">
              expansion FAQ
            </a>
            , Dec. 22, 2026. The paper discloses that its owners also own the
            NBA&rsquo;s Dallas Mavericks.
          </li>
          <li>
            <span className="text-lvinit-black">News 3 / KSNV</span>,{" "}
            <a href={SRC.news3North} className={extCls} target="_blank" rel="noopener noreferrer">
              north Strip sites emerge
            </a>
            , Dec. 16;{" "}
            <a href={SRC.news3Area15} className={extCls} target="_blank" rel="noopener noreferrer">
              AREA15 proposal
            </a>
            , Oct. 13;{" "}
            <a href={SRC.news3Diamond} className={extCls} target="_blank" rel="noopener noreferrer">
              Diamond Arena land
            </a>
            , June 29; and{" "}
            <a href={SRC.news3Road} className={extCls} target="_blank" rel="noopener noreferrer">
              the Tropicana road plan
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5 / KVVU</span>,{" "}
            <a href={SRC.fox5Area15} className={extCls} target="_blank" rel="noopener noreferrer">
              mayor backs AREA15 site
            </a>
            , Oct. 12;{" "}
            <a href={SRC.fox5Paradise} className={extCls} target="_blank" rel="noopener noreferrer">
              Paradise Park plans
            </a>{" "}
            and{" "}
            <a href={SRC.fox5Award} className={extCls} target="_blank" rel="noopener noreferrer">
              the team award and marquee times
            </a>
            , Dec. 22
          </li>
          <li>
            <span className="text-lvinit-black">The Nevada Independent</span>,{" "}
            <a href={SRC.indy} className={extCls} target="_blank" rel="noopener noreferrer">
              the north-versus-south arena debate
            </a>
            , Sept. 24, 2026
          </li>
          <li>
            <span className="text-lvinit-black">Casino.org</span>,{" "}
            <a href={SRC.casinoRw} className={extCls} target="_blank" rel="noopener noreferrer">
              Resorts World&rsquo;s pitch
            </a>
            , Oct. 13, and{" "}
            <a href={SRC.vital} className={extCls} target="_blank" rel="noopener noreferrer">
              Vital Vegas on the Riviera site
            </a>
            , December 2026
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
