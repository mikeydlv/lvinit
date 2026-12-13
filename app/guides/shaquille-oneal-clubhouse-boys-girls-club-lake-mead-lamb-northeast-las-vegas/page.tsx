import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// NEW & NOTEWORTHY / NORTHEAST LAS VEGAS: the Shaquille O'Neal Clubhouse
// (Shaquille O'Neal Youth Complex), 4400 Kell Lane near E Lake Mead Blvd and
// N Lamb Blvd. Built by the LVINIT Daily Publisher (2026-12-13) from the Local
// Radar primary assignment LR-SHAQ-CLUBHOUSE-YOUTH-COMPLEX-KELL-LN (handoff
// 2026-12-13T02:45Z, i.e. Sat Dec 12 ~6:45 p.m. PT).
//
// FACT DISCIPLINE (all re-read 2026-12-13):
// - PRIMARY: bgcsnv.org/shaq-clubhouse: "Opening January 4, 2027!"; 4400
//   Kell Lane near East Lake Mead and North Lamb; developed with The
//   Shaquille O'Neal Foundation, operated by BGCSNV and Communities In Schools
//   of Nevada; features (mental wellness rooms, technology and innovation
//   labs, Early Childhood Center/Pre-K, Raiders-themed multi-sport field, UFC
//   boxing & MMA center, Lakers-themed gym, Notes For Notes music studio);
//   pre-K ages 3-5; pricing (half-day $150/wk, full-day $250/wk, before care
//   $10/wk, after care $20/wk, enrollment $100/yr waived for first 40
//   families; membership $50/yr, after-school $40/wk, morning $20/wk; teens no
//   weekly program fees); active-duty military families free membership;
//   interest list -> open-house invite before doors open.
// - SUPPORTING (attributed): News 3, Dec. 11, 2026: ribbon-cutting Fri Dec
//   11; $24M; 87,000 sq ft complex incl. 33,000 sq ft campus; LVMPD
//   satellite office; grades PK-12; CIS Alumni Center (ages 18-24), described
//   by organizers as nation's first, supported by the Elaine P. Wynn & Family
//   Foundation; UFC Foundation underwrote MMA/boxing center; Raiders
//   Foundation underwrote 54,000 sq ft field; Lakers funded the gym; broke
//   ground summer 2025; Carpenter Sellers Del Gatto Architects; CORE
//   Construction.
// - SUPPORTING (attributed): Las Vegas Focal (Focal News), Dec. 12, 2026:
//   programming begins Jan. 4 after winter break; four-classroom preschool;
//   recording studio for musicians and podcasters; CCSD sold the 4.8-acre site
//   to Clark County for $1, county donated it to the foundation; $4.75M in
//   federal funds; O'Neal quote.
// OMITTED ON PURPOSE (unresolved): the teen membership dollar figure (official
//   page says $50/yr membership but "$40 annual membership fee" for teens, so
//   no teen number is stated); daily hours; capacity (older 150-180 figure);
//   open-house date; Las Vegas Sun story (paywalled, not read); which
//   jurisdiction/town the parcel sits in (described only as near Lake Mead and
//   Lamb in the northeast valley).
// IMAGERY: no first-party photo of the clubhouse or the Lake Mead/Lamb area
//   exists in the image library or repo, and no morning media was added.
//   Card uses a generated editorial cover; hero is photoless. No
//   image-library usage applies.
//   node scripts/generate-guide-cover.mjs --slug shaquille-oneal-clubhouse-boys-girls-club-lake-mead-lamb-northeast-las-vegas \
//     --category "Local Feature" --subject "Shaq Clubhouse" \
//     --out shaquille-oneal-clubhouse-northeast-las-vegas-editorial-cover.webp
// ---------------------------------------------------------------------------

const PATH = "/guides/shaquille-oneal-clubhouse-boys-girls-club-lake-mead-lamb-northeast-las-vegas";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const SRC = {
  bgcsnv: "https://bgcsnv.org/shaq-clubhouse/",
  news3:
    "https://news3lv.com/news/local/grand-opening-held-for-24m-shaquille-oneal-youth-complex",
  focal:
    "https://focalnews.org/las-vegas-nv/local/shaquille-oneal-opens-24-million-youth-complex-in-northeast-las-vegas",
};

const TITLE =
  "Shaq's New Boys & Girls Club at Lake Mead and Lamb Opens to Kids Jan. 4: What's Inside, What It Costs, How to Sign Up";

const meta: StoryMeta = {
  title: "Shaq Clubhouse at Lake Mead & Lamb: Opening, Prices, Sign-Up | LVINIT",
  headline: TITLE,
  description:
    "The $24 million Shaquille O'Neal Clubhouse at 4400 Kell Lane in northeast Las Vegas opens to kids Jan. 4, 2027. What's inside, the published pre-K and after-school prices, and how to get on the interest list.",
  path: PATH,
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Shaq Clubhouse", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function ShaqClubhousePage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "New & Noteworthy",
        headline: TITLE,
        subheadline:
          "The Shaquille O'Neal Clubhouse cut its ribbon Dec. 11 near Lake Mead and Lamb. It's a Boys & Girls Club with pre-K, after-school programs, a Lakers-themed gym, a Raiders-themed field and a UFC boxing and MMA center, and kids start Jan. 4, 2027.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on what's opening and changing on the east side of the valley.",
        stories: [
          {
            name: "Unrivaled Sports Park at Freedom Park",
            href: "/guides/unrivaled-sports-park-freedom-park-east-las-vegas",
            category: "Local Feature",
            dek: "What changed at the old Big League Dreams complex at Pecos and Washington.",
          },
          {
            name: "New K.O. Knudson Middle School",
            href: "/guides/ko-knudson-middle-school-new-campus-st-louis-avenue-las-vegas",
            category: "Local Feature",
            dek: "CCSD's proposed new campus on St. Louis Ave.",
          },
          {
            name: "Moving to Las Vegas",
            href: "/guides/moving-to-las-vegas",
            category: "Moving Here",
            dek: "The honest guide to settling in here.",
          },
        ],
      }}
      ctas={{
        heading: "Figuring out where your family fits in Las Vegas?",
        body:
          "Schools, child care and what's close by shape where people end up living here more than almost anything. If you want the honest version of what different parts of the valley are like for families, ask me.",
      }}
    >
      <StoryLede
        kicker="New & Noteworthy"
        lead="There's a new Boys & Girls Club in northeast Las Vegas, and it's a big one. The Shaquille O'Neal Clubhouse, near East Lake Mead Boulevard and North Lamb Boulevard, held its grand opening Friday, Dec. 11, with Shaq himself cutting the ribbon. It doesn't open to kids until Monday, Jan. 4, 2027. Unlike a lot of ribbon-cuttings, this one came with real details parents can use: the operator has already posted its pre-K and after-school prices. Here's what's inside, what it costs and how to get in line before January."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Where:</span> 4400 Kell Lane,
            near East Lake Mead Blvd and North Lamb Blvd in the northeast
            valley.
          </li>
          <li>
            <span className="text-lvinit-black">Who runs it:</span> Boys &amp;
            Girls Clubs of Southern Nevada and Communities In Schools of
            Nevada. The Shaquille O&rsquo;Neal Foundation developed it.
          </li>
          <li>
            <span className="text-lvinit-black">Opens to kids:</span> Jan. 4,
            2027. The Dec. 11 event was the ceremonial grand opening.
          </li>
          <li>
            <span className="text-lvinit-black">Who it&rsquo;s for:</span>{" "}
            pre-K kids ages 3 to 5, school-age kids and teens, plus an alumni
            center for young adults 18 to 24.
          </li>
          <li>
            <span className="text-lvinit-black">What it costs:</span> Club
            membership is $50 a year, and after-school is $40 a week. Pre-K
            runs $150 a week for half-day and $250 a week for full-day.
            Details are below.
          </li>
          <li>
            <span className="text-lvinit-black">How to get in:</span> join the
            interest list on the{" "}
            <a href={SRC.bgcsnv} className={extCls} target="_blank" rel="noopener noreferrer">
              Boys &amp; Girls Clubs of Southern Nevada clubhouse page
            </a>
            .
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What's inside">
        <p className="text-body-lg text-lvinit-warmgray">
          The{" "}
          <a href={SRC.bgcsnv} className={extCls} target="_blank" rel="noopener noreferrer">
            operator&rsquo;s page
          </a>{" "}
          lists the headline spaces:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>an early childhood center for pre-K</li>
          <li>an LA Lakers-themed gymnasium</li>
          <li>a Las Vegas Raiders-themed multi-sport field</li>
          <li>a UFC-branded boxing and mixed martial arts center</li>
          <li>a Notes for Notes music studio</li>
          <li>mental wellness rooms</li>
          <li>technology and innovation labs</li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The big pro sports names aren&rsquo;t just decoration. According to{" "}
          <a href={SRC.news3} className={extCls} target="_blank" rel="noopener noreferrer">
            News 3
          </a>
          , the UFC Foundation underwrote the boxing and MMA center, the
          Raiders Foundation underwrote the field and the Lakers funded the
          gym. News 3 puts the whole complex at about 87,000 square feet. That
          includes a 33,000-square-foot building and a 54,000-square-foot
          field. The{" "}
          <a href={SRC.focal} className={extCls} target="_blank" rel="noopener noreferrer">
            Las Vegas Focal
          </a>{" "}
          adds that there&rsquo;s a four-classroom preschool and a recording
          studio for musicians and podcasters, plus space for tutoring, games,
          art and meals.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Two pieces make this more than a typical club. Communities In
          Schools of Nevada runs an alumni center on site for 18- to
          24-year-olds. It covers college and career readiness, job help,
          financial literacy and independent-living support, and organizers
          told News 3 it&rsquo;s the first of its kind in the country. The
          building also has a Las Vegas Metropolitan Police Department
          satellite office, which News 3 describes as focused on community
          engagement.
        </p>
      </StorySection>

      <StorySection heading="What it costs">
        <p className="text-body-lg text-lvinit-warmgray">
          These are the prices Boys &amp; Girls Clubs of Southern Nevada
          publishes for this location. The page notes that discounts may be
          available.
        </p>
        <h3 className="mt-8 font-display text-subhead font-bold text-lvinit-black">
          Pre-K (ages 3 to 5)
        </h3>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>Half-day pre-K: $150 a week</li>
          <li>Full-day pre-K: $250 a week</li>
          <li>Before care: $10 a week</li>
          <li>After care: $20 a week</li>
          <li>
            Annual enrollment fee: $100 a year, waived for the first 40
            families who enroll
          </li>
        </ul>
        <h3 className="mt-8 font-display text-subhead font-bold text-lvinit-black">
          Club membership and programs
        </h3>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>Annual membership: $50 a year</li>
          <li>After-school program: $40 a week</li>
          <li>Morning program: $20 a week</li>
          <li>
            Teens: no weekly program fees, just the annual membership fee
          </li>
          <li>Active-duty military families: free membership</li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          One thing to check: the page gives two different numbers for the
          teen membership fee. It says $50 a year for membership, but $40 for
          teens. Ask the club which one applies when you sign up.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          For context, $40 a week for after-school is a fraction of what a lot
          of private after-care costs. That&rsquo;s why I&rsquo;d get on the
          list early, especially for full-day pre-K, if you live or work out
          this way.
        </p>
      </StorySection>

      <StorySection muted heading="How to sign up before Jan. 4">
        <ol className="list-decimal space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            Go to the{" "}
            <a href={SRC.bgcsnv} className={extCls} target="_blank" rel="noopener noreferrer">
              Shaq Clubhouse page at bgcsnv.org
            </a>{" "}
            and fill out the interest-list form. The form is in English and
            Spanish.
          </li>
          <li>
            The club says interest-list families get an invite to an open
            house before the doors open. It hasn&rsquo;t posted that date
            publicly yet.
          </li>
          <li>
            If you want pre-K, ask about enrollment early. The $100 fee is
            waived only for the first 40 families.
          </li>
          <li>
            If you&rsquo;re an active-duty military family, mention it. The
            club says your membership is free.
          </li>
        </ol>
      </StorySection>

      <StorySection heading="Why it matters for this part of town">
        <p className="text-body-lg text-lvinit-warmgray">
          Lake Mead and Lamb isn&rsquo;t where most of the valley&rsquo;s
          shiny new amenities land. Most of the new gyms, rec centers and
          sports complexes go to Summerlin, Henderson and the southwest. A
          $24 million youth campus with pre-K, after-school programs, real
          sports facilities and young-adult support is a big addition for
          families on the northeast side. That&rsquo;s even more true for
          parents who need affordable care for the hours between the end of
          school and the end of work.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It was a public-private effort to get here. The{" "}
          <a href={SRC.focal} className={extCls} target="_blank" rel="noopener noreferrer">
            Las Vegas Focal
          </a>{" "}
          reports that the Clark County School District sold the 4.8-acre site
          to Clark County for $1, the county donated it to the Shaquille
          O&rsquo;Neal Foundation, and the federal government added $4.75
          million. News 3 reports it broke ground in summer 2025, designed by
          Carpenter Sellers Del Gatto Architects and built by CORE
          Construction.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The east side has more going on than people give it credit for. The{" "}
          <Link
            href="/guides/unrivaled-sports-park-freedom-park-east-las-vegas"
            className={linkCls}
          >
            renovated Unrivaled Sports Park at Freedom Park
          </Link>{" "}
          is another big youth sports draw, and CCSD has proposed a{" "}
          <Link
            href="/guides/ko-knudson-middle-school-new-campus-st-louis-avenue-las-vegas"
            className={linkCls}
          >
            new K.O. Knudson Middle School campus
          </Link>
          . In Sunrise Manor, the county approved{" "}
          <Link
            href="/guides/patriot-housing-lv-sunrise-manor-veteran-housing"
            className={linkCls}
          >
            Patriot Housing LV
          </Link>{" "}
          for veterans. If you&rsquo;re new here and comparing parts of town,
          the{" "}
          <Link href="/guides/moving-to-las-vegas" className={linkCls}>
            Moving to Las Vegas guide
          </Link>{" "}
          covers how the valley is laid out.
        </p>
      </StorySection>

      <StorySection muted heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Daily hours.</span> The club
            hasn&rsquo;t published hours for this location yet.
          </li>
          <li>
            <span className="text-lvinit-black">How many kids it can
            serve.</span> I haven&rsquo;t seen a current capacity number, so
            I&rsquo;m not citing one.
          </li>
          <li>
            <span className="text-lvinit-black">The open-house date.</span>{" "}
            It goes to interest-list families and hasn&rsquo;t been posted
            publicly.
          </li>
          <li>
            <span className="text-lvinit-black">The teen fee.</span> As noted
            above, the official page lists both $50 and $40.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Boys &amp; Girls Clubs of
            Southern Nevada</span>, Shaq Clubhouse page (location, partners,
            features, opening date and pricing).{" "}
            <a href={SRC.bgcsnv} className={extCls} target="_blank" rel="noopener noreferrer">
              bgcsnv.org
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">News 3 (KSNV)</span>,
            &ldquo;Grand opening held for $24M Shaquille O&rsquo;Neal Youth
            Complex&rdquo;, Dec. 11, 2026.{" "}
            <a href={SRC.news3} className={extCls} target="_blank" rel="noopener noreferrer">
              news3lv.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">The Las Vegas Focal</span>,
            &ldquo;Shaquille O&rsquo;Neal Opens $24 Million Youth Complex in
            Northeast Las Vegas&rdquo;, Dec. 12, 2026.{" "}
            <a href={SRC.focal} className={extCls} target="_blank" rel="noopener noreferrer">
              focalnews.org
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
