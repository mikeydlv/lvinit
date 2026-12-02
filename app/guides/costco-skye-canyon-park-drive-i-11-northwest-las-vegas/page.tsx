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
// GROWTH & DEVELOPMENT — proposed Costco-anchored shopping center ("Skye
// Canyon Crossing") at the northeast corner of N Skye Canyon Park Dr and I-11,
// Sunstone COM1 parcel, northwest Las Vegas. City case 26-0544.
// Built by the LVINIT Daily Publisher (2026-12-02) from Local Radar primary
// assignment LR-COSTCO-SKYE-CANYON-I11 (run 40).
//
// FACT DISCIPLINE (all read 2026-12-02):
// - PRIMARY: City of Las Vegas Planning Commission agenda, Dec. 8, 2026, 6 p.m.
//   (PrimeGov 62793), item 39 / 26-0544: applicant Skye Realty Holdings, LLC;
//   owner Northland, LLC; 24.02 acres; T-D zone, GC Sunstone designation;
//   Ward 6 (Brune); 39a MOD1 (Sunstone Design Guidelines 1.H), 39b SUP1
//   (166,514 sq ft alcohol off-premise full), 39c SDR1 (176,358 sq ft shopping
//   center + building-orientation waiver); staff recommends DENIAL.
// - PRIMARY: Dec. 8 packet (PrimeGov 62792), pp. 1109-1152: cover sheet
//   (C.C. 01/20/2027; 0 protests / 0 approvals), recommendations, 1,429
//   notices mailed, conditions, staff report (anchor labeled "Costco" on the
//   site plan; three smaller buildings near Brent/Skye Canyon Park with
//   drive-throughs; fuel canopy 15,190 sq ft, ~25 stations / 50 handles, south
//   side; 907 spaces vs 706 required; anchor 35 ft; Brent Lane access: east
//   right-in/right-out, west gated emergency-only; Sunstone guidelines
//   prohibit COM1 access from Brent; two elementary schools north of Brent;
//   CCSD supports with conditions; staff deny plaza exception and 214 vs 278
//   parking-lot trees; >50,000 sq ft grocery exemption from 400-ft school
//   separation; neighborhood meeting 11/16/26 at Bilbray ES library, ~100
//   people, about half in support; ARC approval Oct. 16, 2026; tentative map
//   approved 09/08/2026; field check 10/21/26), elevations ("Costco
//   Wholesale" and "Tire Center" signs drawn), ARC letter (three drive-through
//   restaurants totaling 9,718 sq ft).
// - SECONDARY: Coyote Country 102.7 (Jennifer Eggleston), Nov. 25, 2026:
//   developer Justin Yashouafar; Costco spokeswoman Lisa Tade had no
//   information to share; Brune expects Council in early 2027; developer hopes
//   to break ground by summer 2027 (attributed); earlier Walmart Supercenter
//   plan for the spot abandoned after neighbor opposition.
// OMITTED ON PURPOSE: the second elementary school's name (not confirmed),
//   the plaza square footage (staff report says 1,205; conditions/table say
//   1,201), the preliminary trip-generation table, any opening date, any
//   claim Costco confirmed the store, gas price/membership claims.
// IMAGERY: LVINIT drone stills of Sunstone model homes, the master plan this
//   parcel belongs to. NEITHER shows the Costco site; captions say so.
// ---------------------------------------------------------------------------

const PATH = "/guides/costco-skye-canyon-park-drive-i-11-northwest-las-vegas";
const HERO_IMG =
  "/images/editorial/sunstone-northwest-las-vegas-model-homes-aerial.jpg";
const HERO_ALT =
  "Aerial view of a new-home model complex at Sunstone in northwest Las Vegas, with graded lots and mountains beyond.";
const INLINE_IMG_1 =
  "/images/editorial/sunstone-model-homes-aerial-mountain-backdrop.jpg";
const INLINE_ALT_1 =
  "Aerial of two-story model homes with landscaped backyards in Sunstone, with graded lots and desert mountains behind.";
const linkCls =
  "text-lvinit-blue underline underline-offset-4 decoration-transparent hover:decoration-lvinit-blue";
const extCls = "text-lvinit-blue underline underline-offset-4";

const TITLE =
  "Is a Costco Coming to Skye Canyon? What's Planned at Skye Canyon Park Drive and I-11, and Why City Staff Say No";

const meta: StoryMeta = {
  title: "Costco at Skye Canyon Park Dr and I-11: What's Planned | LVINIT",
  headline: TITLE,
  description:
    "A shopping center anchored by a building labeled Costco is proposed at Skye Canyon Park Drive and I-11 in northwest Las Vegas. What's in the plan, why city staff recommend denial, and when Planning Commission (Dec. 8) and City Council decide.",
  path: PATH,
  image: HERO_IMG,
  imageWidth: 1920,
  imageHeight: 1080,
  imageAlt: HERO_ALT,
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  author: "LVINIT Editorial",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Costco at Skye Canyon Park Dr and I-11", path: PATH },
  ],
};

export const metadata: Metadata = buildStoryMetadata(meta);

export default function CostcoSkyeCanyonPage() {
  return (
    <StoryPage
      meta={meta}
      hero={{
        category: "Growth & Development",
        headline: TITLE,
        subheadline:
          "The site plan puts a 166,514-square-foot store labeled “Costco” on 24 acres next to the freeway. Planning staff recommend denial over one street: Brent Lane, which leads to two elementary schools.",
        image: HERO_IMG,
        imageAlt: HERO_ALT,
        backLink: { label: "All guides", href: "/guides" },
      }}
      relatedStories={{
        heading: "Keep reading",
        intro: "More on how the northwest valley is filling in.",
        stories: [
          {
            name: "A 147-Acre Regional Park for Northwest Las Vegas",
            href: "/guides/northwest-regional-park-log-cabin-el-capitan-las-vegas",
            category: "Growth & Development",
            dek: "The city's planned park at Log Cabin and El Capitan, a few miles away.",
          },
          {
            name: "The Iron Mountain Road Extension",
            href: "/guides/iron-mountain-road-extension-decatur-closure-northwest-las-vegas",
            category: "Growth & Development",
            dek: "How the road network up here is catching up with the homes.",
          },
          {
            name: "A Police Substation and Park at Hualapai and Grand Teton",
            href: "/guides/hualapai-grand-teton-police-substation-park-northwest-las-vegas",
            category: "Growth & Development",
            dek: "Another public project going up in the northwest.",
          },
        ],
      }}
      ctas={{
        heading: "Thinking about the northwest?",
        body:
          "Tell me what you need nearby, shopping, schools, commute, and I'll give you an honest read on which part of the northwest fits.",
      }}
    >
      <StoryLede
        kicker="Growth & Development"
        lead="If you live in Skye Canyon or Sunstone, you've probably heard the rumor: a Costco next to I-11. Here's what's actually on paper. A developer has filed plans with the City of Las Vegas for a shopping center at the northeast corner of Skye Canyon Park Drive and I-11, and the big building on the site plan is labeled “Costco.” It goes to the city's Planning Commission on Dec. 8, and city planning staff are recommending denial. Not because of the store, but because of how it connects to Brent Lane."
      />

      <StorySection heading="The short version">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">What:</span> a 176,358-square-foot
            shopping center on 24.02 acres. The anchor is a 166,514-square-foot
            building labeled &ldquo;Costco&rdquo; on the site plan, with a fuel
            station and three smaller buildings with drive-throughs.
          </li>
          <li>
            <span className="text-lvinit-black">Where:</span> the northeast
            corner of North Skye Canyon Park Drive and Interstate 11, in the
            Sunstone master plan in northwest Las Vegas (Ward 6). Brent Lane
            runs along the north side of the site.
          </li>
          <li>
            <span className="text-lvinit-black">Who:</span> the applicant is
            Skye Realty Holdings, LLC; the property owner is Northland, LLC.
          </li>
          <li>
            <span className="text-lvinit-black">Is Costco confirmed?</span>{" "}
            Not publicly. The city documents label the store &ldquo;Costco,&rdquo;
            but Costco itself hasn&rsquo;t announced it. A Costco spokeswoman
            told Coyote Country 102.7 in late November the company had no
            information to share.
          </li>
          <li>
            <span className="text-lvinit-black">Status:</span> city planning
            staff recommend denial. Planning Commission hears it Tuesday,
            Dec. 8, 2026, at 6 p.m. A City Council date of Jan. 20, 2027 is
            listed in the staff report.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="What's in the plan">
        <p className="text-body-lg text-lvinit-warmgray">
          The site is the commercial parcel Sunstone calls COM1, a wedge of
          land between the freeway, Skye Canyon Park Drive and Brent Lane. It
          was cleared of rocks and vegetation when city staff checked it in
          October. According to the staff report, the plan looks like this:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">The anchor store:</span>{" "}
            166,514 square feet, 35 feet tall, with its back to Brent Lane and
            its entrance facing a big surface parking lot. The building
            elevations in the city packet show &ldquo;Costco Wholesale&rdquo;
            and &ldquo;Tire Center&rdquo; signs, though signage isn&rsquo;t
            part of what&rsquo;s being approved.
          </li>
          <li>
            <span className="text-lvinit-black">A fuel station:</span> a
            15,190-square-foot canopy with roughly 25 fueling stations and 50
            pump handles on the south side of the site, the side farthest from
            the schools and homes.
          </li>
          <li>
            <span className="text-lvinit-black">Three smaller buildings:</span>{" "}
            near the corner of Brent Lane and Skye Canyon Park Drive, with
            drive-throughs. The Sunstone architectural review letter describes
            them as restaurants. No tenants are named.
          </li>
          <li>
            <span className="text-lvinit-black">Parking:</span> 907 spaces,
            where city code requires 706.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The main entrance would be the signalized intersection on Skye Canyon
          Park Drive, with left and right turns allowed. Delivery trucks would
          use that entrance and loop clockwise around the edge of the site to
          stay away from shopper traffic.
        </p>
      </StorySection>

      <StoryGallery
        columns={1}
        images={[
          {
            src: INLINE_IMG_1,
            alt: INLINE_ALT_1,
            label: "The master plan around it",
            caption:
              "LVINIT drone still of model homes in Sunstone, the master plan this commercial parcel belongs to. It shows the kind of neighborhood around the site, not the proposed shopping center land.",
          },
        ]}
      />

      <StorySection heading="Why city staff recommend denial: Brent Lane">
        <p className="text-body-lg text-lvinit-warmgray">
          This is the part most people haven&rsquo;t heard. The city&rsquo;s
          planning staff aren&rsquo;t objecting to a big-box store on this
          land. Commercial use there is consistent with the Sunstone land use
          plan. The objection is about access.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Sunstone&rsquo;s design guidelines, which are part of the master
          plan&rsquo;s development agreement with the city, specifically
          prohibit access to this parcel from Brent Lane. Two elementary
          schools sit just north of Brent Lane, and the street is the
          east-west connection from a growing neighborhood to Skye Canyon Park
          Drive. The developer wants to change that rule to allow two
          driveways on Brent:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            an eastern driveway that&rsquo;s right-in, right-out only, serving
            the north parking lot and the smaller buildings at the corner; and
          </li>
          <li>
            a gated, emergency-only access at the west end of Brent Lane.
          </li>
        </ul>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          Staff&rsquo;s position, in short: the schools and the future homes
          west of them would be hurt by the extra traffic, so the rule should
          stay. Because they don&rsquo;t support that change, staff recommend
          denial of the whole package, including the site plan and the alcohol
          permit.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          It&rsquo;s worth knowing who&rsquo;s on the other side. The Clark
          County School District supports the project with Brent Lane access,
          as long as the east driveway is right-in, right-out with a median
          blocking left turns and the west access is gated for emergencies
          only. Sunstone&rsquo;s own architectural review committee approved
          the requests in October.
        </p>
      </StorySection>

      <StorySection muted heading="The other things staff flagged">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">No public plaza.</span> Sites
            this size have to set aside some outdoor public plaza space. The
            plan has none, and staff deny that exception, suggesting some of
            the extra parking would work better as plaza space.
          </li>
          <li>
            <span className="text-lvinit-black">Fewer parking-lot trees.</span>{" "}
            214 trees where 278 are required. Staff deny that exception too.
            The landscaping along Brent Lane also falls short of what Sunstone
            requires.
          </li>
          <li>
            <span className="text-lvinit-black">Building placement.</span> City
            rules want buildings at the corner; the plan puts a smaller building
            there and the big store farther back. Staff note it isn&rsquo;t
            practical to put a building that size on a curved lot line, but
            still recommend denial because they oppose the project overall.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="Alcohol sales and the schools">
        <p className="text-body-lg text-lvinit-warmgray">
          The plan includes a permit to sell beer, wine and spirits in the
          store. City code normally keeps stores like that at least 400 feet
          from schools, and there are two schools within 400 feet of the
          property. But grocery stores over 50,000 square feet are exempt from
          that rule, and staff say the store labeled &ldquo;Costco&rdquo;
          qualifies. Less than 16,651 square feet would be used to display and
          sell alcohol. Staff still recommend denying the permit, only because
          they don&rsquo;t support the overall project.
        </p>
      </StorySection>

      <StorySection muted heading="What neighbors said">
        <p className="text-body-lg text-lvinit-warmgray">
          The developer held a neighborhood meeting on Nov. 16 in the library
          at James H. Bilbray Elementary School on Brent Lane. About 100 people
          came, according to the staff report. Their concerns: Brent Lane
          access and student safety, traffic congestion, truck traffic and
          parking lot safety. About half of those there supported the project,
          and others said they&rsquo;d support it if Brent Lane stayed closed
          off.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The city mailed 1,429 notices and notified 10 neighborhood
          associations. As of the staff report, no formal protest or support
          letters had been filed.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          This corner has been fought over before. Coyote Country reported
          that an earlier plan for a Walmart Supercenter at the same spot was
          dropped after neighbors opposed it. Ward 6 Councilwoman Nancy Brune
          told the station residents are mostly excited about jobs and
          commercial space, but she raised concerns about traffic and
          pedestrian safety near the two elementary schools.
        </p>
      </StorySection>

      <StorySection heading="What this means if you live up here">
        <p className="text-body-lg text-lvinit-warmgray">
          The far northwest has added a lot of homes faster than it has added
          places to shop. That&rsquo;s why a warehouse club off I-11 gets
          people&rsquo;s attention. It&rsquo;s also why the fight is about one
          residential street rather than the store itself.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          For families at the schools on Brent Lane, the question is whether
          shoppers would end up cutting through a school street. For people
          coming from the neighborhoods west of the schools, a Brent Lane
          driveway would be a shortcut into the parking lot instead of going
          around to Skye Canyon Park Drive. Those two things pull in different
          directions, and that&rsquo;s the trade-off Planning Commission is
          being asked to weigh.
        </p>
        <p className="mt-5 text-body-lg text-lvinit-warmgray">
          The road network up here is still changing too. The{" "}
          <Link
            href="/guides/iron-mountain-road-extension-decatur-closure-northwest-las-vegas"
            className={linkCls}
          >
            Iron Mountain Road extension
          </Link>{" "}
          is reshaping how people get around, and the city is planning a{" "}
          <Link
            href="/guides/northwest-regional-park-log-cabin-el-capitan-las-vegas"
            className={linkCls}
          >
            147-acre regional park at Log Cabin and El Capitan
          </Link>
          . If you&rsquo;re weighing the area as a place to live, my{" "}
          <Link
            href="/guides/monument-hills-northwest-las-vegas"
            className={linkCls}
          >
            Monument Hills guide
          </Link>{" "}
          covers one of the newest communities nearby.
        </p>
      </StorySection>

      <StorySection muted heading="What happens next">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Tuesday, Dec. 8, 2026, 6 p.m.:</span>{" "}
            Planning Commission public hearing, item 39 (case 26-0544), at City
            Hall, 495 S. Main St.
          </li>
          <li>
            <span className="text-lvinit-black">Jan. 20, 2027:</span> the City
            Council date listed in the staff report. Dates like this can move.
          </li>
          <li>
            <span className="text-lvinit-black">If it&rsquo;s approved:</span>{" "}
            the conditions would ban commercial trucks from the Brent Lane
            driveways and require a traffic study, including a recommendation
            on medians in Brent Lane, before any building or grading permits.
          </li>
          <li>
            <span className="text-lvinit-black">Construction:</span> no start
            date is set. The developer, Justin Yashouafar, told Coyote Country
            he hopes to break ground by summer 2027. That&rsquo;s his goal, not
            a schedule.
          </li>
        </ul>
      </StorySection>

      <StorySection heading="What I haven't confirmed">
        <ul className="list-disc space-y-3 pl-5 text-body-lg text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">Costco itself.</span> The store
            is labeled Costco in the city documents. Costco hasn&rsquo;t
            publicly confirmed it.
          </li>
          <li>
            <span className="text-lvinit-black">The votes.</span> Planning
            Commission hasn&rsquo;t voted yet. I&rsquo;ll update this after
            Dec. 8.
          </li>
          <li>
            <span className="text-lvinit-black">The smaller tenants.</span> No
            restaurant names are in anything I read.
          </li>
          <li>
            <span className="text-lvinit-black">A first-hand look.</span> I
            haven&rsquo;t photographed the site for LVINIT yet. The photos here
            are from Sunstone, not the shopping center land.
          </li>
        </ul>
      </StorySection>

      <StorySection muted heading="Sources">
        <ul className="space-y-3 text-body text-lvinit-warmgray">
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            Planning Commission agenda, Dec. 8, 2026, item 39 (26-0544).{" "}
            <a
              href="https://lasvegas.primegov.com/Public/CompiledDocument/62793"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              lasvegas.primegov.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">City of Las Vegas</span>,
            Planning Commission agenda packet, Dec. 8, 2026: staff report,
            conditions, Sunstone ARC letter and plans for 26-0544 (packet pages
            1109-1152; large file).{" "}
            <a
              href="https://lasvegas.primegov.com/Public/CompiledDocument/62792"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              lasvegas.primegov.com
            </a>
          </li>
          <li>
            <span className="text-lvinit-black">Coyote Country 102.7</span>,
            &ldquo;Developer files plans for Costco-anchored shopping center in
            northwest Las Vegas,&rdquo; Nov. 25, 2026.{" "}
            <a
              href="https://coyotecountrylv.com/2026/11/25/developer-files-plans-for-costco-anchored-shopping-center-in-northwest-las-vegas/"
              className={extCls}
              target="_blank"
              rel="noopener noreferrer"
            >
              coyotecountrylv.com
            </a>
          </li>
        </ul>
      </StorySection>
    </StoryPage>
  );
}
