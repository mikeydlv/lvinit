import type { Metadata } from "next";
import Link from "next/link";
import { buildStoryMetadata, type StoryMeta } from "@/lib/story";
import { StoryPage, StoryLede, StorySection } from "@/components/story";

// ---------------------------------------------------------------------------
// LIVING IN LAS VEGAS: RTC bus fares go up in August 2027 (board vote Dec. 10,
// 2026). Built by the LVINIT Daily Publisher (2026-12-21) from Local Radar item
// LR-RTC-FARE-INCREASE-2027, its top new-URL candidate. That day's primary and
// both fallbacks were updates to existing pages, not new articles.
//
// FACT DISCIPLINE (all read 2026-12-21):
// - Las Vegas Sun, Dec. 11: unanimous vote; full residential, reduced and
//   Strip fares; 15-day and 3-day Strip passes eliminated; four-ride coupon
//   book and 22-ride monthly pass eliminated; 10-ride book stays until 2028;
//   two-year fare evaluation policy; Nov. 30 revision kept the two-hour pass;
//   no free transfers or fare capping.
// - News 3, Dec. 11-12: old and new prices for every residential and Strip
//   product; paratransit single $3 to $3.50, 10-ride $30 to $35, 46-ride $80
//   to $90.
// - KTNV, Dec. 16: Dec. 10 approval, August 2027; 22-ride pass $40 now, $77 at
//   the new single fare; half-price groups; ~$70 cost per paratransit trip;
//   eligible paratransit riders ride regular routes free; $10-11M a year.
// - Nevada Current (via Yahoo) and The Center Square (via Yahoo): first
//   increase since 2010; peer agencies; possible 2028 ballot measure.
// - RTC (PRIMARY, forward.rtcsnv.com and its fact sheet/FAQ PDFs): fares
//   unchanged 15+ years and rising; $118.5M annual shortfall; cuts of up to
//   42% as early as 2028; fuel tax can't fund transit; $780/yr transit cost.
// CONFLICTS RESOLVED: the Sun prints a $4 paratransit single; News 3 says
//   $3.50 and KTNV's 22 rides for $77 is $3.50 each, so $3.50 is used and the
//   conflict is disclosed. The Sun's "$2" current 24-hour price is a typo
//   (News 3, KTNV: $5).
// OMITTED: exact August date (not found), May's proposed route changes (final
//   status unconfirmed), which fare table the RED LINE falls under.
// NOT READ: rtcsnv.com fare page (HTTP 403 to this run); said so on the page.
// IMAGERY: no first-party RTC bus photo exists, so the hero is photoless and
//   the card uses a generated editorial cover. No image-library usage applies.
// ---------------------------------------------------------------------------

const PATH = "/guides/las-vegas-bus-fares-august-2027-rtc-deuce-prices";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";
const pCls = "text-body-lg text-lvinit-warmgray";
const ulCls = "mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray";

const TITLE =
  "Las Vegas Bus Fares Go Up in August 2027: What Every RTC and Deuce Pass Will Cost";

const meta: StoryMeta = {
  title: "Las Vegas Bus Fares 2027: New RTC and Deuce Prices | LVINIT",
  headline: TITLE,
  description:
    "RTC bus fares rise in August 2027: $2.50 a ride, $7 for 24 hours, $80 for 31 days, and $5 a ride on the Strip. Every new price, which passes go away, and who still pays half.",
  path: PATH,
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Las Vegas Bus Fares 2027", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

type Row = [string, string, string, string];

const residential: Row[] = [
  ["Single ride", "$2", "$2.50", "$1.25"],
  ["2-hour pass", "$3", "$3.50", "$1.75"],
  ["24-hour pass", "$5", "$7", "$3.50"],
  ["7-day pass", "$20", "$25", "$12.50"],
  ["31-day pass (30-day today)", "$65", "$80", "$40"],
];

const strip: Row[] = [
  ["Single ride", "$4", "$5", "$2.50"],
  ["2-hour pass", "$6", "$7", "$3.50"],
  ["24-hour pass", "$8", "$10", "$5"],
];

function FareTable({ caption, rows }: { caption: string; rows: Row[] }) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[320px] border-collapse text-left text-body text-lvinit-warmgray">
        <caption className="pb-3 text-left text-caption text-lvinit-warmgray">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-lvinit-lightgray text-lvinit-black">
            <th scope="col" className="py-3 pr-3 font-medium">Pass</th>
            <th scope="col" className="py-3 pr-3 font-medium">Now</th>
            <th scope="col" className="py-3 pr-3 font-medium">Aug. 2027</th>
            <th scope="col" className="py-3 font-medium">Reduced, Aug. 2027</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, now, next, reduced]) => (
            <tr key={name} className="border-b border-lvinit-lightgray">
              <th scope="row" className="py-3 pr-3 font-normal text-lvinit-black">
                {name}
              </th>
              <td className="py-3 pr-3">{now}</td>
              <td className="py-3 pr-3 font-medium text-lvinit-black">{next}</td>
              <td className="py-3">{reduced}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const sources = [
  {
    who: "Las Vegas Sun",
    what: "bus fares and pass prices going up starting August 2027, Dec. 11, 2026 (full, reduced and Strip fares, eliminated passes, fare policy).",
    href: "https://lasvegassun.com/news/2026/dec/11/bus-fares-and-pass-prices-go-up-across-southern-ne/",
    label: "lasvegassun.com",
  },
  {
    who: "News 3",
    what: "Southern Nevada public transit fares going up in 2027, Dec. 11, 2026 (old and new prices, paratransit fares).",
    href: "https://news3lv.com/news/local/southern-nevada-public-transit-increasing-2027-bus-las-vegas-strip-transportation-rtc",
    label: "news3lv.com",
  },
  {
    who: "KTNV",
    what: "RTC approves first bus fare increase in more than a decade, Dec. 16, 2026 (paratransit pass, reduced-fare groups, RTC interview).",
    href: "https://www.ktnv.com/news/rtc-approves-first-bus-fare-increase-in-more-than-a-decade-raising-costs-for-las-vegas-riders",
    label: "ktnv.com",
  },
  {
    who: "RTC of Southern Nevada",
    what: "Let’s Go Forward, the agency’s transit funding site, fact sheet and FAQs (shortfall, possible service cuts, fuel tax limits).",
    href: "https://forward.rtcsnv.com/the-challenge/",
    label: "forward.rtcsnv.com",
  },
  {
    who: "Nevada Current",
    what: "RTC to raise fares to fund service in Southern Nevada, via Yahoo (first increase since 2010, opposition).",
    href: "https://www.yahoo.com/news/us/articles/rtc-raise-fares-fund-southern-130027567.html",
    label: "yahoo.com",
  },
  {
    who: "The Center Square",
    what: "Nevada public transit raises fares amid $118.5M shortfall, via Yahoo (possible 2028 ballot measure).",
    href: "https://www.yahoo.com/news/us/articles/nevada-public-transit-raises-fares-171000479.html",
    label: "yahoo.com",
  },
];

export default function LasVegasBusFares2027Page() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Living in Las Vegas",
        headline: TITLE,
        subheadline:
          "The RTC board approved its first fare increase since 2010. Nothing changes until August, so here's what to expect, which passes disappear, and when a pass still beats paying per ride.",
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on getting around the valley.",
        stories: [
          {
            name: "The Maryland Parkway RED LINE",
            href: "/guides/maryland-parkway-red-line-rtc-las-vegas",
            category: "Growth & Development",
            dek: "The RTC's rapid bus: what's running and what's still torn up.",
          },
          {
            name: "Driverless Ubers in Las Vegas",
            href: "/guides/driverless-uber-las-vegas-motional-robotaxi",
            category: "Local Feature",
            dek: "Another way people are starting to get around town.",
          },
          {
            name: "Moving to Las Vegas: Where to Start",
            href: "/guides/moving-to-las-vegas",
            category: "Moving to Las Vegas",
            dek: "The starting point if you're new to the valley.",
          },
        ],
      }}
      ctas={{
        heading: "Trying to live here with one car, or none?",
        body:
          "It's doable in some parts of the valley and a grind in others. Tell me where you'd be working and I'll give you an honest read.",
      }}
    >
      <StoryLede
        kicker="Living in Las Vegas"
        lead="Riding the bus in Las Vegas is about to cost more, just not yet. On Dec. 10, the Regional Transportation Commission board voted to raise fares starting in August 2027. A regular ride goes from $2 to $2.50, a 24-hour pass from $5 to $7, and the monthly pass from $65 to $80. On the Strip, a single ride goes from $4 to $5."
      />

      <StorySection heading="The new prices">
        <p className="text-body-lg text-lvinit-warmgray">
          The RTC runs two price lists: one for residential routes, meaning
          the regular buses around the valley, and a higher one for the Strip,
          including the Deuce.
        </p>
        <FareTable caption="Residential routes" rows={residential} />
        <FareTable caption="Strip routes, including the Deuce" rows={strip} />
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The biggest jump by percentage is the 24-hour residential pass, up
          40%. The monthly pass goes up about 23%, though it also picks up a
          day, from 30 days to 31.
        </p>
      </StorySection>

      <StorySection muted heading="Which passes are going away">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>The 15-day residential pass.</li>
          <li>The three-day Strip pass, the one a lot of visitors know.</li>
          <li>
            For paratransit, the 22-ride monthly pass and the four-ride coupon
            book.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The two-hour pass was on that list too. The RTC put it back after
          riders pushed for it during a comment period that drew more than
          8,000 responses. That matters here, because the RTC doesn&rsquo;t
          offer free transfers. If your trip takes two buses, the two-hour
          pass will be $3.50 instead of $5 for two single rides.
        </p>
      </StorySection>

      <StorySection heading="When a pass is worth it at the new prices">
        <p className="text-body-lg text-lvinit-warmgray">
          This is my math from the approved residential prices, at full fare:
        </p>
        <ul className={ulCls}>
          <li>
            <span className="text-lvinit-black">24-hour pass:</span> worth it
            at three rides. Three singles would be $7.50.
          </li>
          <li>
            <span className="text-lvinit-black">7-day pass:</span> breaks even
            at 10 rides. That&rsquo;s five days of there and back on one bus.
          </li>
          <li>
            <span className="text-lvinit-black">31-day pass:</span> breaks
            even at 32 rides, or 16 round trips on one bus. If you commute
            five days a week, you&rsquo;re past that.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Buying 12 monthly passes costs $780 today and will cost $960. That&rsquo;s
          $180 more, which is real money for the people who ride most. It&rsquo;s
          also still a fraction of what owning a car costs, if the bus goes
          where you need it to go. In a lot of this valley, that second part is
          the harder question.
        </p>
      </StorySection>

      <StorySection muted heading="Who still pays half">
        <p className="text-body-lg text-lvinit-warmgray">
          Reduced fares stay at 50%. KTNV lists seniors, veterans, students
          and people with disabilities among those eligible, and points riders
          to the RTC&rsquo;s reduced-fare ID card. If you qualify and
          haven&rsquo;t applied, do it before August.
        </p>
      </StorySection>

      <StorySection heading="Paratransit riders take the hardest hit">
        <p className="text-body-lg text-lvinit-warmgray">
          Paratransit is the RTC&rsquo;s service for people whose disability
          keeps them from using regular buses. The changes there:
        </p>
        <ul className={ulCls}>
          <li>
            <span className="text-lvinit-black">Single ride:</span> $3 to
            $3.50. The Las Vegas Sun printed $4. News 3 reported $3.50, and
            KTNV&rsquo;s numbers work out to $3.50, so that&rsquo;s what
            I&rsquo;m using.
          </li>
          <li>
            <span className="text-lvinit-black">10-ride coupon book:</span>{" "}
            $30 to $35, and it&rsquo;s set to be discontinued in 2028.
          </li>
          <li>
            <span className="text-lvinit-black">46-ride monthly pass:</span>{" "}
            $80 to $90.
          </li>
          <li>
            <span className="text-lvinit-black">22-ride monthly pass:</span>{" "}
            gone. It costs $40 today. Those same 22 rides will run $77, per
            KTNV.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          So someone taking 22 rides a month pays nearly double. The RTC told
          KTNV it sells about 550 of those passes on average and that each
          paratransit trip costs the agency around $70 to provide. Eligible
          paratransit customers who can use regular RTC routes will still ride
          those free.
        </p>
      </StorySection>

      <StorySection muted heading="Why the RTC did it, and why it won't fix the problem">
        <p className="text-body-lg text-lvinit-warmgray">
          The RTC projects a shortfall of about $118.5 million a year. The
          fare increase is expected to bring in $10 million to $11 million.
          The agency doesn&rsquo;t pretend otherwise. Its own funding site
          asks whether higher fares will solve the shortfall and answers:
          &ldquo;No.&rdquo;
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Transit here leans on a slice of local sales tax, and the RTC says
          that funding hasn&rsquo;t changed in more than 20 years while the
          valley kept growing. Gas tax money can only go to roads. Without a
          new source, the RTC says it could cut up to 42% of bus service as
          early as 2028.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Riders and advocates who spoke against the increase said even 50
          cents lands on the people least able to absorb it. A review done for
          the RTC concluded the new fares don&rsquo;t have an adverse impact
          on minority or low-income riders. Opponents disagreed. Board chair
          Justin Jones, a Clark County commissioner, asked for help at the
          2027 Legislature, saying Nevada is one of only three states without
          dedicated state transit funding.
        </p>
      </StorySection>

      <StorySection heading="What this means if you live here, or might">
        <p className="text-body-lg text-lvinit-warmgray">
          For most people reading this, 50 cents a ride isn&rsquo;t the
          deciding factor. The 42% is. If you&rsquo;re picking a place partly
          because it&rsquo;s on a bus line, the thing to watch in 2027 is
          whether lawmakers find the money, because that decides how often the
          bus comes and whether it comes at all. The RTC hasn&rsquo;t
          published a list of routes it would cut that I could find, so
          don&rsquo;t assume yours is on it or safe from it.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          For now, the service I&rsquo;d look at first is the{" "}
          <Link
            href="/guides/maryland-parkway-red-line-rtc-las-vegas"
            className={linkCls}
          >
            RED LINE on Maryland Parkway
          </Link>
          , which launched in August with a bus every 12 minutes during the
          day. And if you want a neighborhood where you can skip the car for
          more of your week, start with the{" "}
          <Link href="/neighborhoods/downtown-arts-district" className={linkCls}>
            Downtown Arts District
          </Link>
          .
        </p>
      </StorySection>

      <StorySection muted heading="What to watch next">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The exact start date.</span>{" "}
            Every report says August 2027. I haven&rsquo;t found a specific
            day.
          </li>
          <li>
            <span className="text-lvinit-black">The 2027 Legislature.</span>{" "}
            That&rsquo;s where the RTC is asking for a permanent funding
            source.
          </li>
          <li>
            <span className="text-lvinit-black">A possible 2028 ballot measure.</span>{" "}
            The RTC&rsquo;s incoming CEO, Angela Castro, told The Center
            Square a sales tax question for transportation is being discussed.
            Nothing is on a ballot yet.
          </li>
          <li>
            <span className="text-lvinit-black">Future increases.</span> The
            board also approved a policy to evaluate fares every two years.
            Any increase would still need a board vote.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Sources">
        <p className={pCls}>
          I couldn&rsquo;t open the RTC&rsquo;s own fare page while putting
          this together, so the prices above come from local reporting on the
          Dec. 10 vote, checked against each other. Before you buy a pass,
          confirm it at{" "}
          <a
            href="https://www.rtcsnv.com/ways-to-travel/fares-passes/"
            className={extCls}
            target="_blank"
            rel="noopener noreferrer"
          >
            rtcsnv.com
          </a>
          .
        </p>
        <ul className="mt-5 space-y-3 text-body text-lvinit-warmgray">
          {sources.map((s) => (
            <li key={s.href}>
              <span className="text-lvinit-black">{s.who}</span>, {s.what}{" "}
              <a
                href={s.href}
                className={extCls}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </StorySection>
    </StoryPage>
  );
}
