import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// GROWTH & DEVELOPMENT / NEW & NOTEWORTHY — the Neon Museum's planned move to
// Boyd Gaming-owned land at Main St and Stewart Ave, announced Mon Dec 14,
// 2026. Built by the LVINIT Daily Publisher (2026-12-15) from Local Radar
// primary assignment LR-NEON-MUSEUM-RELOCATION-MAIN-STEWART.
//
// FACT DISCIPLINE — all re-read this run (2026-12-15):
// - Neon Museum release, Dec 14, 2026 (PRIMARY): new site at the corner of
//   Stewart Ave and Main St next to the Fremont Street Experience, made
//   possible by the City of Las Vegas and Boyd Gaming. Speakers: Mayor Shelley
//   Berkley, Councilwoman Shondra Summers-Armstrong, LVCVA CEO and museum
//   trustee Steve Hill, Executive Director/CEO Aaron Berger. Visitation ~20,000
//   to 200,000+ a year since 2012 opening. Current campus 2.27 acres;
//   collection exceeds 12,000 objects. Museum keeps operating at 770 Las Vegas
//   Blvd during a planning phase; more details later.
// - News3LV (read): Boyd Gaming owns the land; near Main Street Station; LOI is
//   "a first step in a development process" headed to City Council; some
//   visitors turned away on sellout nights; schools denied field trips.
// - KTNV (read): 3.25-acre property (attributed, not in release); 50 schools on
//   the free field trip waitlist last year; no price tag or opening date; new
//   site-specific economic impact study planned; public/private funding info
//   may come in coming months.
// - Fox5 (read): about half a block from Fremont Street, next to the Mob
//   Museum; "public-private partnership."
// OMITTED (unresolved or conflicting): sign counts / share on display (KTNV
// 325 signs & 35% vs Fox5 ~250 shown & ~900 stored — conflict; release gives
// 12,000+ objects instead); current use of the site; any city CIP dollars;
// fate of 770 Las Vegas Blvd N and La Concha; 2024 Arts District plan; cost,
// funding split, council date, construction or opening dates.
// MUST NOT CLAIM: construction start, council approval, opening year, that
// the current Boneyard is closing, or that LVINIT visited the site.
// IMAGERY — No Neon Museum, Fremont Street or Main/Stewart photography exists
// in the image library (54 images searched) and no morning media was added.
// Photoless hero; card uses a generated editorial cover. No image-library
// usage applies.
//   node scripts/generate-guide-cover.mjs --slug neon-museum-moving-main-street-stewart-downtown-las-vegas \
//     --category "Local Feature" --subject "Neon Museum Move" \
//     --out neon-museum-move-downtown-las-vegas-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/neon-museum-moving-main-street-stewart-downtown-las-vegas";
const TITLE =
  "The Neon Museum Is Moving Next to Fremont Street. Here’s What We Know So Far";
const RELEASE_URL =
  "https://neonmuseum.org/news/the-neon-museum-identifies-site-for-relocation-in-the-heart-of-downtown-las-vegas/";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const meta: StoryMeta = {
  title: "Neon Museum Moving to Main St & Stewart Ave Downtown | LVINIT",
  headline: TITLE,
  description:
    "The Neon Museum plans to move from Las Vegas Blvd to Boyd Gaming-owned land at Main Street and Stewart Avenue, half a block from Fremont Street. Where it's going, why, what stays open, and what still has to happen.",
  path: PATH,
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Neon Museum Relocation", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function NeonMuseumRelocationPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The city, Boyd Gaming and the museum signed a letter of intent on Dec. 14. The Boneyard isn't going anywhere yet, and there's no price tag or opening date.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on what's changing downtown.",
        stories: [
          {
            name: "Downtown & the Arts District",
            href: "/neighborhoods/downtown-arts-district",
            category: "Neighborhoods",
            dek: "The full LVINIT guide to living in and around downtown Las Vegas.",
          },
          {
            name: "The Vegas Loop under downtown",
            href: "/guides/vegas-loop-downtown-las-vegas-tunnel-expansion",
            category: "Local Feature",
            dek: "Where the Boring Company got approval to tunnel under more of downtown.",
          },
          {
            name: "The Binion's Horseshoe sign relighting",
            href: "/guides/binions-horseshoe-sign-neon-museum-relighting-downtown-las-vegas",
            category: "New & Noteworthy",
            dek: "The restored 1988 horseshoe that once marked Fremont and 1st, now in the Boneyard.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about living near downtown?",
        body:
          "Downtown keeps adding reasons to stick around after dark. If you're wondering what living close to it is actually like, ask me.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="The Neon Museum is planning to leave its spot on Las Vegas Boulevard for a bigger site at Main Street and Stewart Avenue, about half a block from the Fremont Street Experience. The City of Las Vegas, Boyd Gaming and the museum announced a signed letter of intent on Monday, Dec. 14, 2026. It's a first step, not a done deal: there's no cost, no construction date and no opening date yet, and the museum stays open where it is in the meantime."
      />

      <StorySection heading="Where it's going">
        <p className="text-body-lg text-lvinit-warmgray">
          The museum&rsquo;s own announcement puts the new home at the corner
          of Stewart Avenue and Main Street, next to the Fremont Street
          Experience. News3LV reports Boyd Gaming owns the land, close to Main
          Street Station, and News3LV and Fox5 both place it next to the
          Mob Museum. KTNV reports the property is 3.25 acres. The museum
          hasn&rsquo;t published an address or a site plan.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          If you know downtown, that&rsquo;s a big shift in where the museum
          sits. Today it&rsquo;s at 770 Las Vegas Blvd. N., near Bonanza Road,
          a short drive or a long, not-especially-pleasant walk from Fremont.
          The new site would put it in the same few blocks as the Mob Museum,
          the Fremont Street Experience and the downtown casinos. In other
          words, somewhere people already are.
        </p>
      </StorySection>

      <StorySection muted heading="Why the museum wants to move">
        <p className="text-body-lg text-lvinit-warmgray">
          Simple version: it outgrew the place. According to CEO and Executive
          Director Aaron Berger, annual visitors have gone from about 20,000 to
          more than 200,000 since the museum opened in 2012. The current campus
          is 2.27 acres, and the collection is now more than 12,000 objects,
          per the museum.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Berger told News3LV that some visitors get turned away on sellout
          nights, schools have been turned down for field trips because of
          capacity, and there isn&rsquo;t enough indoor space for a lot of the
          collection. KTNV reports 50 schools were on the waitlist for the
          museum&rsquo;s free field trip program last year. &ldquo;Nobody learns
          from something in a closet, so let&rsquo;s get it out,&rdquo; Berger
          told KTNV.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          You&rsquo;ll see different numbers floating around for how many signs
          are on display versus in storage. The reports don&rsquo;t agree, so
          I&rsquo;m leaving them out until the museum publishes its own.
        </p>
      </StorySection>

      <StorySection heading="What hasn't changed (yet)">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The Boneyard is still open.</span>{" "}
            The museum says it keeps operating at 770 Las Vegas Blvd. N. during
            planning. If you have tickets, nothing about this announcement
            changes them.
          </li>
          <li>
            <span className="text-lvinit-black">Nothing is under construction.</span>{" "}
            A letter of intent is an agreement to work toward a deal. Mayor
            Shelley Berkley called it &ldquo;a first step in a development
            process,&rdquo; per News3LV.
          </li>
          <li>
            <span className="text-lvinit-black">No cost or timeline.</span>{" "}
            KTNV reports there&rsquo;s no official price tag or opening date,
            and that details on public and private funding may come in the
            coming months. The museum says &ldquo;additional details will be
            announced later.&rdquo;
          </li>
          <li>
            <span className="text-lvinit-black">The old site&rsquo;s future.</span>{" "}
            Nobody has said what happens to the current campus on Las Vegas
            Boulevard once the museum moves.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What still has to happen">
        <p className="text-body-lg text-lvinit-warmgray">
          The city, Boyd Gaming and the museum now have to negotiate a formal
          development agreement, and that agreement has to be approved by the
          Las Vegas City Council. No council date has been announced. KTNV
          reports a new economic impact study focused on the Main and Stewart
          site is also planned.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          On the museum side, the next phase is planning what goes on the site,
          indoors and out. The museum says it wants the new campus to tell the
          story of Las Vegas&rsquo;s past, present and future, and to grow its
          STEAM education and historic preservation work. &ldquo;Our ambition
          isn&rsquo;t simply to build a bigger Neon Museum,&rdquo; Berger said
          in the release.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Speakers at Monday&rsquo;s announcement were Mayor Berkley,
          Councilwoman Shondra Summers-Armstrong, LVCVA CEO and museum trustee
          Steve Hill, and Berger.
        </p>
      </StorySection>

      <StorySection heading="What it means for downtown">
        <p className="text-body-lg text-lvinit-warmgray">
          Right now, the Neon Museum is a destination you drive to, see, and
          leave. Put it half a block from Fremont, near the Mob Museum, and it
          becomes part of a walkable night out: dinner, the Mob Museum, the
          signs, Fremont. Berger made that pitch himself, telling KTNV a larger
          space could bring more foot traffic and longer stays downtown.
          Whether that plays out depends on a design and a deal that
          don&rsquo;t exist yet.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It also lands in a stretch where a lot is already moving. The Boring
          Company has city approval to{" "}
          <Link
            href="/guides/vegas-loop-downtown-las-vegas-tunnel-expansion"
            className={linkCls}
          >
            tunnel the Vegas Loop under more of downtown
          </Link>
          , a nonprofit is turning the old Third Street movie theater into an{" "}
          <Link
            href="/guides/third-street-arts-campus-downtown-las-vegas"
            className={linkCls}
          >
            arts campus
          </Link>{" "}
          a few blocks away, and Lennar is building{" "}
          <Link
            href="/guides/the-foundry-lennar-cashman-downtown-las-vegas"
            className={linkCls}
          >
            new homes on the old Cashman Center land
          </Link>{" "}
          just up Las Vegas Boulevard. If you&rsquo;re weighing whether
          downtown is somewhere you&rsquo;d actually want to live, our{" "}
          <Link href="/neighborhoods/downtown-arts-district" className={linkCls}>
            Downtown &amp; Arts District guide
          </Link>{" "}
          is the place to start, and{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas
          </Link>{" "}
          covers the bigger picture.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          And if you&rsquo;ve never been to the Boneyard, don&rsquo;t wait for
          the new one. The museum&rsquo;s{" "}
          <Link
            href="/guides/binions-horseshoe-sign-neon-museum-relighting-downtown-las-vegas"
            className={linkCls}
          >
            newly relit Binion&rsquo;s Horseshoe sign
          </Link>{" "}
          is one more reason to go now. Hours and tickets are on{" "}
          <a
            href="https://neonmuseum.org/"
            className={extCls}
            target="_blank"
            rel="noopener noreferrer"
          >
            neonmuseum.org
          </a>
          .
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          LVINIT hasn&rsquo;t photographed the Main and Stewart site for this
          story, so there are no photos here rather than borrowed ones.
          We&rsquo;ll add our own, and update this page when the development
          agreement goes to the council.
        </p>
      </StorySection>

      <StorySection muted heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The Neon Museum</span>,
            &ldquo;The Neon Museum Identifies Site for Relocation in the Heart
            of Downtown Las Vegas,&rdquo; Dec. 14, 2026.{" "}
            <a
              href={RELEASE_URL}
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              neonmuseum.org
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News3LV</span>, Neon Museum
            moving to new site downtown, Dec. 14, 2026.{" "}
            <a
              href="https://news3lv.com/news/local/neon-museum-moving-new-site-downtown-las-vegas-dtlv-boyd-gaming-fremont-street-experience-nevada-tourism-attractions-history"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              news3lv.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">KTNV</span>, &ldquo;Neon Museum
            plans major move near Fremont Street,&rdquo; Dec. 14, 2026.{" "}
            <a
              href="https://www.ktnv.com/news/neon-museum-plans-major-move-near-fremont-street-making-room-for-more-las-vegas-history"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              ktnv.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Fox5</span>, City of Las Vegas
            leaders announce downtown expansion for the Neon Museum, Dec. 14,
            2026.{" "}
            <a
              href="https://www.fox5vegas.com/2026/12/14/city-las-vegas-leaders-announce-downtown-expansion-neon-museum/"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              fox5vegas.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
