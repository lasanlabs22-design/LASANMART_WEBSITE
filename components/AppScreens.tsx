import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  BatteryFull,
  Bell,
  Check,
  ChevronDown,
  CirclePlay,
  CircleCheckBig,
  Eye,
  FileText,
  Flag,
  Hash,
  Heart,
  House,
  ImagePlus,
  Laptop,
  LayoutGrid,
  MapPin,
  Phone,
  Plus,
  Search,
  Share2,
  Signal,
  Store,
  User,
  UserCheck,
  UserRound,
  UserStar,
  Utensils,
  Wallet,
  Wifi,
  X,
  type LucideIcon,
} from "lucide-react";
import LoopVideo from "./LoopVideo";
import { ONLINE_SERVICES, OFFLINE_SERVICES } from "@/lib/site";
import { BUSINESS_IDEAS } from "@/lib/businessIdeas";

/*
 * Lasan Mart screens, drawn from the app's source (v4.0.0) at its own
 * sizes and colours (theme/colors.ts), with the app's own artwork from
 * public/app. Each one fills a 360×760 .device-ui box.
 */

const P = "#5F259F";
const P_SOFT = "#F0E9F9";
const TEXT = "#1A1A1A";
const LIGHT = "#767676";
const BORDER = "#E0E0E0";
const SURFACE = "#F5F5F5";
const GOLD = "#FFD166";
const DEEP = "#2E1065";

const tint = (c: string, pct: number) =>
  `color-mix(in srgb, ${c} ${pct}%, transparent)`;

/** The app's artwork, already sized for these screens */
function Art({
  src,
  w,
  h,
  className,
  style,
}: {
  src: string;
  w: number;
  h: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Image
      src={`/app/${src}.webp`}
      width={w}
      height={h}
      alt=""
      unoptimized
      draggable={false}
      className={className}
      style={style}
    />
  );
}

/* "Website & CRM" -> "website-crm", the artwork's file name */
const artName = (label: string) =>
  label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/**
 * purple: inside PurpleTop, under the app's purple headers (HeaderInset)
 * dark: over full-screen video. light: a plain white screen.
 */
function StatusBar({ tone = "light" }: { tone?: "light" | "purple" | "dark" }) {
  return (
    <div
      className="relative h-[38px] flex items-center justify-between px-6 text-[13px] font-semibold"
      style={{ color: tone === "light" ? TEXT : "#fff" }}
    >
      <span>12:13</span>
      <span className="absolute left-1/2 top-[10px] -translate-x-1/2 w-[18px] h-[18px] rounded-full bg-black" />
      <span className="flex items-center gap-1.5">
        <Signal size={14} strokeWidth={2.6} />
        <Wifi size={14} strokeWidth={2.6} />
        <BatteryFull size={19} strokeWidth={2} />
      </span>
    </div>
  );
}

/**
 * The purple top of a screen: status bar and header as one block, so
 * there's no seam between them when the phone is scaled. Its colour also
 * runs a few pixels past the top and sides, for the phone's rounded
 * screen edge to clip, so no white shows through along the edge.
 */
function PurpleTop({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative text-white" style={{ background: P }}>
      <span
        aria-hidden
        className="absolute -top-2 -inset-x-2 bottom-0"
        style={{ background: P }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

/** The purple page header: back button, title, spacer or action */
function Header({
  title,
  right,
  left: Left = ArrowLeft,
  big = false,
}: {
  title: string;
  right?: LucideIcon;
  /** Lasan Tools opens as a modal, so it closes with an × */
  left?: LucideIcon;
  /** Lasan Tools' title is the bolder, larger display face */
  big?: boolean;
}) {
  const Right = right;
  return (
    <PurpleTop>
      <StatusBar tone="purple" />
      <div className="flex items-center justify-between px-3.5 py-2.5">
        <span className="w-[38px] h-[38px] rounded-xl flex items-center justify-center bg-white/16">
          <Left size={20} />
        </span>
        <span className={big ? "display text-[19px]" : "display-md text-[17px]"}>{title}</span>
        {Right ? (
          <span className="w-[38px] h-[38px] rounded-xl flex items-center justify-center bg-white/16">
            <Right size={19} />
          </span>
        ) : (
          <span className="w-[38px]" />
        )}
      </div>
    </PurpleTop>
  );
}

function GroupTitle({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[11px] font-bold uppercase tracking-[0.07em] mt-6 mb-3"
      style={{ color: LIGHT }}
    >
      {children}
    </p>
  );
}

/* ---------- Home ---------- */

function SectionHeading({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex items-center justify-between px-4 mb-3.5">
      <div className="flex items-center gap-2.5">
        <span className="w-1 h-5 rounded-sm" style={{ background: P }} />
        <span>
          <span className="block display text-[21px] leading-none">{title}</span>
          <span className="block text-[12px] mt-1" style={{ color: LIGHT }}>
            {sub}
          </span>
        </span>
      </div>
      <span className="text-[13px] font-bold" style={{ color: P }}>
        View all ›
      </span>
    </div>
  );
}

/** Artwork standing on its own, no tile, as in CategoryCarousal */
function ServiceArt({ label }: { label: string }) {
  return (
    <span className="w-[70px] h-[98px] flex flex-col items-center">
      <Art
        src={`services/${artName(label)}`}
        w={64}
        h={64}
        className="w-16 h-16 object-contain mb-[5px]"
      />
      <span className="h-[28px] text-[10.5px] font-bold leading-[14px] text-center">
        {label}
      </span>
    </span>
  );
}

/** Two rows of artwork, scrolling sideways — the fifth column peeks */
function ServiceRow({
  title,
  sub,
  items,
}: {
  title: string;
  sub: string;
  items: string[];
}) {
  const cols: string[][] = [];
  for (let i = 0; i < 10; i += 2) cols.push(items.slice(i, i + 2));
  return (
    <div className="mt-[22px]">
      <SectionHeading title={title} sub={sub} />
      <div className="flex gap-1.5 px-4 overflow-hidden">
        {cols.map((col) => (
          <div key={col[0]} className="flex flex-col gap-2.5 shrink-0">
            {col.map((label) => (
              <ServiceArt key={label} label={label} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Purple for the open tab, deep gold for the rest, as in BottomTabNavigator */
const TABS: ([LucideIcon, string] | null)[] = [
  [House, "Home"],
  [CirclePlay, "Lasan Vibes"],
  null,
  [CircleCheckBig, "My Requests"],
  [User, "My Account"],
];

function TabBar({ active }: { active: string }) {
  return (
    <div
      className="absolute inset-x-0 bottom-0 h-[76px] bg-white border-t flex pt-1.5"
      style={{ borderColor: BORDER }}
    >
      {TABS.map((tab) =>
        tab ? (
          <TabItem key={tab[1]} icon={tab[0]} label={tab[1]} on={tab[1] === active} />
        ) : (
          <span key="tools" className="flex-1 flex justify-center">
            <span
              className="-mt-[24px] w-[58px] h-[58px] rounded-full border-4 border-white flex items-center justify-center text-white"
              style={{
                background: `linear-gradient(135deg, #7B3FC4, ${P})`,
                boxShadow: `0 6px 12px ${tint(P, 45)}, 0 0 18px ${tint(P, 45)}`,
              }}
            >
              <LayoutGrid size={24} />
            </span>
          </span>
        ),
      )}
    </div>
  );
}

function TabItem({ icon: Icon, label, on }: { icon: LucideIcon; label: string; on: boolean }) {
  return (
    <span
      className="flex-1 flex flex-col items-center gap-1"
      style={{ color: on ? P : "#8C6A00" }}
    >
      <Icon size={23} strokeWidth={on ? 2.4 : 1.8} />
      <span className="text-[10px] font-medium">{label}</span>
    </span>
  );
}

/**
 * scroll: how far the page has been scrolled under the fixed header, in
 * px. About 240 brings the Offline Marketing row into view.
 * height: the screen's height at 360 wide, for phones taller than a real
 * one (the one in the founder's photo is 834).
 */
export function HomeScreen({
  scroll = 0,
  height = 760,
}: {
  scroll?: number;
  height?: number;
}) {
  return (
    <div className="device-ui bg-white" style={{ height }}>
      <div className="relative z-10">
      <PurpleTop>
      <StatusBar tone="purple" />

      {/* HomeHeader: purple, with the search bar left white */}
      <div className="flex items-center gap-2 px-4 py-2.5">
        <span className="flex items-center gap-[3px] rounded-[10px] px-2.5 h-[42px] text-[12px] font-medium text-white bg-white/16">
          <MapPin size={16} fill="#fff" color={P} strokeWidth={2} />
          Tirupati
          <ChevronDown size={14} className="text-white/80" />
        </span>
        <span
          className="flex-1 flex items-center gap-2 rounded-[10px] px-3 h-[42px] text-[14px] font-medium bg-white"
          style={{ color: LIGHT }}
        >
          <Search size={18} />
          Search...
        </span>
        <span className="relative w-[42px] h-[42px] rounded-[10px] flex items-center justify-center text-white bg-white/16">
          <Bell size={23} strokeWidth={1.8} />
          <span
            className="absolute top-[5px] right-[5px] min-w-[17px] h-[17px] px-1 rounded-full border-2 text-[9.5px] font-bold flex items-center justify-center"
            style={{ background: GOLD, borderColor: P, color: DEEP }}
          >
            2
          </span>
        </span>
      </div>
      </PurpleTop>
      </div>

      <div style={{ marginTop: -scroll }}>
      {/* HomeGreeting */}
      <div
        className="relative overflow-hidden mx-4 mt-4 py-4 pl-[18px] pr-4 rounded-[22px] border flex items-center gap-3"
        style={{
          background: "linear-gradient(135deg, #EFE6FC, #FBF8FF)",
          borderColor: "rgba(95,37,159,0.10)",
        }}
      >
        <span className="absolute -right-10 -top-[50px] w-40 h-40 rounded-full bg-[rgba(95,37,159,0.08)]" />
        <span className="absolute right-[50px] -bottom-[46px] w-[90px] h-[90px] rounded-full bg-[rgba(232,174,0,0.10)]" />
        <span className="relative flex-1">
          <span
            className="block text-[10.5px] font-bold tracking-[0.13em] opacity-75"
            style={{ color: P }}
          >
            GOOD AFTERNOON
          </span>
          <span className="block display text-[22px] leading-[28px] mt-0.5">
            Hey, Ravi! 👋
          </span>
          <span className="block text-[12.5px] leading-[17px] mt-0.5" style={{ color: LIGHT }}>
            Explore our services and grow your business
          </span>
        </span>
        <span
          className="relative w-[60px] h-[60px] rounded-full p-[2.5px] shrink-0"
          style={{ background: "linear-gradient(135deg, #FFE29A, #E8AE00)" }}
        >
          <span className="block w-full h-full rounded-full bg-white p-[2.5px]">
            <span
              className="w-full h-full rounded-full flex items-center justify-center text-white text-[17px] font-bold"
              style={{ background: P }}
            >
              RK
            </span>
          </span>
        </span>
      </div>

      {/* BusinessIdeasBanner */}
      <div className="mt-6 px-4">
        <div
          className="relative overflow-hidden rounded-[20px] min-h-[126px] px-4 py-3.5 flex items-center shadow-[0_6px_12px_rgba(0,0,0,0.18)]"
          style={{ background: "#3B0A78" }}
        >
          <Art
            src="business-ideas"
            w={328}
            h={126}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(46,16,101,0.85), rgba(46,16,101,0) 65%)",
            }}
          />
          <span className="relative w-[56%]">
            <span
              className="inline-block rounded-[5px] px-1.5 py-0.5 text-[8px] font-bold tracking-[0.1em] mb-1.5"
              style={{ color: GOLD, background: "rgba(255,209,102,0.22)" }}
            >
              FREE · 20+ SECTORS
            </span>
            <span className="block display text-[19px] text-white mb-[3px]">
              Business Ideas
            </span>
            <span className="block text-[12px] leading-4 text-white/78">
              See what&apos;s working for businesses like yours
            </span>
            <span
              className="mt-2.5 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11.5px] font-bold"
              style={{ background: GOLD, color: DEEP }}
            >
              Explore ideas
              <ArrowRight size={14} />
            </span>
          </span>
        </div>
      </div>

      <ServiceRow
        title="Online Marketing"
        sub="Get found, followed and chosen online"
        items={ONLINE_SERVICES}
      />
      <ServiceRow
        title="Offline Marketing"
        sub="Be seen on every street and screen"
        items={OFFLINE_SERVICES}
      />
      </div>

      <TabBar active="Home" />
    </div>
  );
}

/* ---------- All Services (Home's "View all") ---------- */

const CATEGORY = {
  online: { title: "Online Marketing", sub: "Get found, followed and chosen online", items: ONLINE_SERVICES },
  offline: { title: "Offline Marketing", sub: "Be seen on every street and screen", items: OFFLINE_SERVICES },
};

/** AllServicesScreen.tsx: every service in a category, three to a row */
export function AllServicesScreen({ category = "offline" }: { category?: "online" | "offline" }) {
  const { title, sub, items } = CATEGORY[category];
  return (
    <div className="device-ui bg-white">
      <Header title={title} />
      <div className="p-4">
        <p className="text-[13.5px] leading-5 mb-[18px]" style={{ color: LIGHT }}>
          {sub}. Tap a service to tell us what you need.
        </p>
        <div className="grid grid-cols-3 gap-x-2.5 gap-y-[18px]">
          {items.map((label) => (
            <span key={label} className="flex flex-col items-center">
              <Art
                src={`services/${artName(label)}`}
                w={80}
                h={80}
                className="w-20 h-20 object-contain mb-1.5"
              />
              <span className="text-[12.5px] leading-4 font-bold text-center">{label}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Business Ideas ---------- */

export function IdeasScreen() {
  const idea =
    BUSINESS_IDEAS.find((b) => b.sector === "Restaurants & Cafes") ??
    BUSINESS_IDEAS[0];
  const sectors = [
    "Retail & Shops",
    "Restaurants & Cafes",
    "Real Estate",
    "Healthcare & Clinics",
    "Education & Coaching",
  ];
  return (
    <div className="device-ui bg-white">
      <Header title="Business Ideas" />
      <div className="p-4">
        <div className="flex flex-wrap gap-2">
          {sectors.map((s) => {
            const on = s === idea.sector;
            return (
              <span
                key={s}
                className="rounded-[20px] border-[1.5px] px-3 py-2 text-[12px] font-bold"
                style={{
                  background: on ? TEXT : "#fff",
                  borderColor: on ? TEXT : BORDER,
                  color: on ? "#fff" : LIGHT,
                }}
              >
                {s}
              </span>
            );
          })}
        </div>

        <div
          className="mt-6 rounded-[18px] p-4 flex items-center gap-3"
          style={{ background: P_SOFT }}
        >
          <span
            className="w-[42px] h-[42px] rounded-[14px] bg-white flex items-center justify-center shrink-0"
            style={{ color: P }}
          >
            <Utensils size={20} />
          </span>
          <span>
            <span
              className="block text-[9.5px] font-bold tracking-[0.08em] mb-1"
              style={{ color: P }}
            >
              {idea.sector.toUpperCase()}
            </span>
            <span className="block display text-[18px] leading-[22px]">
              {idea.headline}
            </span>
          </span>
        </div>

        <GroupTitle>What to do</GroupTitle>
        {idea.opportunities.slice(0, 3).map((o, i) => (
          <div key={o} className="flex gap-[11px] mb-3">
            <span
              className="w-[22px] h-[22px] rounded-lg flex items-center justify-center text-[11px] font-bold shrink-0"
              style={{ background: P_SOFT, color: P }}
            >
              {i + 1}
            </span>
            <span className="text-[13.5px] leading-[19px]">{o}</span>
          </div>
        ))}

        <GroupTitle>Start with these services</GroupTitle>
        <div className="flex flex-wrap gap-2">
          {idea.bestServices.map((s) => (
            <span
              key={s}
              className="flex items-center gap-1.5 rounded-[10px] px-[11px] py-2 text-[12.5px] font-bold"
              style={{ background: SURFACE }}
            >
              <Check size={12} color={P} strokeWidth={3} />
              {s}
            </span>
          ))}
        </div>

        <div className="mt-5 rounded-xl px-3 py-2.5 flex gap-2 items-start bg-[#E7F6F2] text-[#0B7A66] text-[12.5px] leading-[18px]">
          <Wallet size={17} className="shrink-0 mt-px" />
          {idea.budgetNote}
        </div>

        <div
          className="mt-5 h-[54px] rounded-[14px] flex items-center justify-center gap-2 text-white text-[15px] font-bold"
          style={{ background: P, boxShadow: `0 8px 18px ${tint(P, 35)}` }}
        >
          Get help with this
          <ArrowRight size={17} />
        </div>
      </div>
    </div>
  );
}

/* ---------- Hire a Freelancer ---------- */

/*
 * As the screen opens: nothing picked yet, so every service shows, each
 * with the empty ring that says it can be picked.
 */

type Freelancer = { id: string; label: string; blurb: string };

/** freelancerServices.ts, in the app's order */
const FREELANCERS: Freelancer[] = [
  { id: "iphone-photography", label: "iPhone Photography", blurb: "Quick, sharp phone shoots" },
  { id: "camera-videography", label: "Camera & Videography", blurb: "Pro photo and video shoots" },
  { id: "drone", label: "Cinematic Drone Photo & Video", blurb: "Aerial photos and video" },
  { id: "video-editing", label: "Video Editing", blurb: "Cutting, colour, subtitles" },
  { id: "creatives-brochures", label: "Creatives & Brochures", blurb: "Posts, flyers, brochures" },
  { id: "theatre-ads", label: "Theatre Ads", blurb: "Your ad on cinema screens" },
  { id: "software-development", label: "Software Development", blurb: "Websites, apps, automation" },
];

/* The grid fits the screen in the app: (664 − intro − padding) ÷ 4 rows */
const BOX_W = 159;
const BOX_H = 126;
const BOX_BLACK = "#0E0E12";

/** The empty ring in each box's corner (BoxTick, not picked) */
function BoxRing() {
  return (
    <span className="absolute top-3 right-3 w-[22px] h-[22px] rounded-full border-[1.5px] border-white/70" />
  );
}

function FreelancerBox({ s }: { s: Freelancer }) {
  const artH = BOX_H - 54;
  return (
    <div
      className="relative rounded-[18px] border-2 border-transparent overflow-hidden flex flex-col"
      style={{ width: BOX_W, height: BOX_H, background: BOX_BLACK }}
    >
      <div className="relative flex justify-center overflow-hidden" style={{ height: artH }}>
        <Art src={`freelancers/${s.id}`} w={108} h={artH} className="h-full w-auto object-contain" />
        <span
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, rgba(14,14,18,0) 60%, ${BOX_BLACK})`,
          }}
        />
      </div>
      <div className="flex-1 flex flex-col justify-center px-[11px] pb-1.5">
        <span className="display text-[13.5px] leading-[17px] text-white line-clamp-2">
          {s.label}
        </span>
        <span className="text-[11px] leading-[14px] text-white/75 mt-0.5 truncate">
          {s.blurb}
        </span>
      </div>
      <BoxRing />
    </div>
  );
}

/** A lone last service runs full width: art on the right, copy on the left */
function FreelancerBanner({ s }: { s: Freelancer }) {
  return (
    <div
      className="relative rounded-[18px] border-2 border-transparent overflow-hidden flex items-center w-full"
      style={{ height: BOX_H, background: BOX_BLACK }}
    >
      <Art
        src={`freelancers/${s.id}`}
        w={Math.round((BOX_H * 1100) / 472)}
        h={BOX_H}
        className="absolute top-0 right-0 h-full w-auto max-w-none"
      />
      <span
        className="absolute inset-0"
        style={{
          background: "linear-gradient(90deg, rgba(14,14,18,0.85), rgba(14,14,18,0) 60%)",
        }}
      />
      <span className="relative w-[48%] px-4">
        <span className="block display text-[17px] leading-[21px] text-white">{s.label}</span>
        <span className="block text-[12px] leading-4 text-white/78 mt-1">{s.blurb}</span>
      </span>
      <BoxRing />
    </div>
  );
}

export function TalentScreen() {
  const rows: Freelancer[][] = [];
  for (let i = 0; i < FREELANCERS.length; i += 2) rows.push(FREELANCERS.slice(i, i + 2));
  return (
    <div className="device-ui bg-white">
      <Header title="Hire a Freelancer" />
      <div className="p-4">
        <p className="text-[13.5px] leading-5 mb-3.5" style={{ color: LIGHT }}>
          Pick what you need — more than one is fine. Our team finds the right
          person and comes back with a quote.
        </p>
        <div className="flex flex-col gap-2.5">
          {rows.map((row) => (
            <div key={row[0].id} className="flex gap-2.5">
              {row.length === 1 ? (
                <FreelancerBanner s={row[0]} />
              ) : (
                row.map((s) => <FreelancerBox key={s.id} s={s} />)
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Hoarding details ---------- */

/* Violet and gold, as in HoardingDetailScreen.tsx */
const H_BG = "#22123F";
const H_GOLD = "#FFC93C";
const H_INK = "#2A1650";

/** The live listing on the API, as the app shows it */
const HOARDING = {
  title: "Korlagunta, Facing Lasan Media Works",
  place: "Reddy and Reddy Colony, VV Mahal Road, Tirupati",
  price: 85000,
  minMonths: 3,
};

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function HoardingScreen() {
  const { title, place, price, minMonths } = HOARDING;
  const months = [minMonths, ...[1, 3, 6, 9, 12].filter((m) => m > minMonths)];
  const picked = minMonths;
  return (
    <div className="device-ui bg-white">
      <div className="relative z-10">
        <Header title="Hoarding details" />
      </div>

      {/* Scrolled a little, as you would to reach the month picker */}
      <div className="-mt-[64px]">
        <div
          className="relative overflow-hidden rounded-b-[28px]"
          style={{ background: H_BG }}
        >
          <span className="absolute -right-[70px] -bottom-[70px] w-60 h-60 rounded-full bg-white/6" />
          <div className="relative h-[252px]">
            <Art src="hoarding" w={378} h={252} className="w-full h-full object-cover" />
            <span
              className="absolute inset-0"
              style={{ background: `linear-gradient(180deg, rgba(34,18,63,0) 60%, ${H_BG})` }}
            />
          </div>

          <div className="relative px-4 pb-5 -mt-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-[10px] px-2.5 py-[5px] bg-[#E7F6EF] text-[#0B8457] text-[12px] font-bold">
              <span className="w-[7px] h-[7px] rounded-full bg-[#0B8457]" />
              Available now
            </span>
            <p className="display text-[23px] leading-[29px] text-white mt-2.5">{title}</p>
            <p className="flex items-start gap-[5px] mt-2 text-[13.5px] leading-[19px] text-white/78">
              <MapPin size={16} fill={H_GOLD} color={H_BG} className="shrink-0 mt-px" />
              {place}
            </p>

            <div className="mt-4 p-4 rounded-[18px] border border-white/12 bg-white/7 flex items-center justify-between">
              <span>
                <span className="block text-[10.5px] font-bold tracking-[0.11em] text-white/60">
                  RENT
                </span>
                <span className="block display text-[26px] mt-0.5" style={{ color: H_GOLD }}>
                  {inr(price)}
                  <span className="font-[family-name:var(--font-body)] font-medium text-[13px] tracking-normal text-white/65">
                    {" "}
                    / month
                  </span>
                </span>
              </span>
              <span
                className="rounded-[10px] border px-2.5 py-1.5 text-[12px] font-bold"
                style={{
                  color: H_GOLD,
                  borderColor: "rgba(255,201,60,0.55)",
                  background: "rgba(255,201,60,0.12)",
                }}
              >
                Min. {minMonths} months
              </span>
            </div>
          </div>
        </div>

        <div className="p-4">
          <p className="display text-[16px] mt-1 mb-3">How long do you need it?</p>
          <div className="flex gap-2">
            {months.map((m) => {
              const on = m === picked;
              return (
                <span
                  key={m}
                  className="flex-1 flex flex-col items-center py-2.5 rounded-[14px] border-[1.5px]"
                  style={{ background: on ? H_BG : "#fff", borderColor: on ? H_BG : BORDER }}
                >
                  <span className="display text-[18px]" style={{ color: on ? H_GOLD : TEXT }}>
                    {m}
                  </span>
                  <span className="text-[11px] mt-px" style={{ color: on ? "rgba(255,255,255,0.75)" : LIGHT }}>
                    months
                  </span>
                </span>
              );
            })}
          </div>
          <div
            className="mt-3 px-3.5 py-3 rounded-[14px] flex items-center justify-between"
            style={{ background: P_SOFT }}
          >
            <span className="text-[13px]">
              {inr(price)} × {picked} months
            </span>
            <span className="display text-[17px]" style={{ color: H_INK }}>
              {inr(price * picked)}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky footer */}
      <div
        className="absolute inset-x-0 bottom-0 bg-white border-t px-4 pt-3 pb-[30px] flex items-center gap-3.5"
        style={{ borderColor: BORDER }}
      >
        <span className="flex-1">
          <span className="block display text-[18px]" style={{ color: H_INK }}>
            {inr(price * picked)}
          </span>
          <span className="block text-[11.5px]" style={{ color: LIGHT }}>
            est. for {picked} months
          </span>
        </span>
        <span
          className="h-[52px] px-[18px] rounded-[14px] flex items-center gap-2 text-[15px] font-bold shadow-[0_6px_12px_rgba(184,134,11,0.3)]"
          style={{ background: H_GOLD, color: H_INK }}
        >
          Request this hoarding
          <ArrowRight size={17} />
        </span>
      </div>
    </div>
  );
}

/* ---------- Lasan Tools ---------- */

/** LasanToolsScreen.tsx's three tools */
const TOOLS = [
  {
    id: "quotation",
    title: "Quotation Generation",
    tagline: "Professional quotes in under a minute",
    detail:
      "Build branded quotations with your logo, line items and taxes, then send them on WhatsApp or email straight from your phone.",
    points: ["Branded templates", "GST-ready", "Share instantly"],
    base: "#B0290C",
    badge: "FREE TOOL",
    free: true,
  },
  {
    id: "attendance",
    title: "Attendance Management",
    tagline: "Know who showed up, without the register",
    detail:
      "Mark staff attendance with a tap, track leaves and shifts, and pull monthly reports when it is time to calculate salaries.",
    points: ["One-tap marking", "Leave tracking", "Monthly reports"],
    base: "#017270",
    badge: "SUBSCRIPTION · ON REQUEST",
  },
  {
    id: "crm",
    title: "Customised CRM",
    tagline: "A CRM shaped around how you work",
    detail:
      "Stop forcing your business into someone else's software. We build the fields, stages and reports your team actually uses.",
    points: ["Your workflow", "Your fields", "Fully supported"],
    base: "#4B0A98",
    badge: "CUSTOM-BUILT · ON REQUEST",
  },
];

export function ToolsScreen() {
  return (
    <div className="device-ui bg-white">
      <Header title="Lasan Tools" left={X} big />
      <div className="p-4">
        <p className="text-[13px] leading-[19px] mb-5" style={{ color: LIGHT }}>
          Quotation Generation is free to use right away. Attendance Management
          (subscription plans) and Customised CRM (built for you) are set up on
          request — tap one to enquire.
        </p>

        {TOOLS.map((t) => (
          <div
            key={t.id}
            className="relative mb-3 rounded-[20px] overflow-hidden shadow-[0_6px_12px_rgba(0,0,0,0.16)]"
            style={{ background: t.base }}
          >
            <div className="relative min-h-[149px] px-3.5 py-3 flex items-center">
              <Art
                src={`tools/${t.id}`}
                w={328}
                h={149}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span
                className="absolute inset-0"
                style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.3), rgba(0,0,0,0) 60%)" }}
              />
              <span className="relative w-[52%]">
                <span
                  className="inline-block rounded-[5px] px-1.5 py-0.5 mb-1.5 text-[8.5px] font-bold tracking-[0.09em]"
                  style={
                    t.free
                      ? { background: GOLD, color: DEEP }
                      : { background: "rgba(255,255,255,0.2)", color: "#fff" }
                  }
                >
                  {t.badge}
                </span>
                <span className="block display text-[18px] leading-[22px] text-white">
                  {t.title}
                </span>
                <span className="block text-[12px] leading-4 font-bold text-white/88 mt-1">
                  {t.tagline}
                </span>
              </span>
            </div>

            <div className="px-3.5 pb-3.5">
              <p className="text-[12px] leading-[17px] text-white/82">{t.detail}</p>
              <div className="flex flex-wrap mt-1 pr-10">
                {t.points.map((p) => (
                  <span
                    key={p}
                    className="mr-1.5 mt-1.5 flex items-center gap-1 rounded-[7px] px-2 py-1 bg-white/16 text-white text-[10px] font-bold"
                  >
                    <Check size={11} strokeWidth={3} />
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <span className="absolute right-3.5 bottom-3.5 w-[30px] h-[30px] rounded-full bg-white/22 flex items-center justify-center text-white">
              <ArrowRight size={16} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Lasan Vibes ---------- */

export function VibesScreen({ active = true }: { active?: boolean }) {
  return (
    <div className="device-ui bg-black text-white">
      <LoopVideo
        src="/media/vibes-chef.mp4"
        poster="/media/vibes-chef.jpg"
        active={active}
        className="absolute inset-0 w-full h-full"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75" />
      <div className="relative">
        <StatusBar tone="dark" />
      </div>

      <span className="absolute top-[52px] left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-[20px] px-3 py-1.5 bg-black/35">
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#B48CFF" }} />
        <span className="display-md text-[13px]">Lasan Vibes</span>
      </span>

      <div className="absolute right-3 bottom-[150px] flex flex-col items-center gap-5 text-[11px] font-bold">
        {[
          [Heart, "1.2K", true],
          [Eye, "8.4K", false],
          [Flag, "Report", false],
        ].map(([Icon, label, filled]) => {
          const I = Icon as LucideIcon;
          return (
            <span key={label as string} className="flex flex-col items-center gap-1">
              <I
                size={28}
                fill={filled ? "#FF4D6D" : "none"}
                strokeWidth={filled ? 0 : 2}
              />
              {label as string}
            </span>
          );
        })}
      </div>

      <div className="absolute left-4 right-16 bottom-[96px]">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="w-8 h-8 rounded-full border-[1.5px] flex items-center justify-center"
            style={{ borderColor: "#B48CFF" }}
          >
            <span className="w-[26px] h-[26px] rounded-full bg-white/20 flex items-center justify-center text-[11px] font-bold">
              G
            </span>
          </span>
          <span className="text-[14px] font-bold">grillhouse.tpt</span>
        </div>
        <p className="text-[13px] leading-[19px] text-white/90">
          Live grill counter this weekend. Come hungry 🔥
        </p>
      </div>

      <TabBar active="Lasan Vibes" />
    </div>
  );
}

/* ---------- Quotation ---------- */

export function QuoteScreen() {
  const lines = [
    ["Shop-front hoarding, 20×10 ft", "1", "₹18,000"],
    ["Flex printing and fixing", "2", "₹5,000"],
  ];
  return (
    <div className="device-ui bg-white flex flex-col">
      <Header title="New Quotation" right={FileText} />
      <div className="flex-1 overflow-hidden p-4">
        <div
          className="flex items-center gap-2 rounded-xl p-3 text-[12px]"
          style={{ background: SURFACE, color: LIGHT }}
        >
          <ImagePlus size={17} color="#12B3A0" />
          Lakshmi Ads · logo will appear as watermark
        </div>
        <p className="flex items-center gap-1 mt-3 text-[12px] font-bold" style={{ color: LIGHT }}>
          <Hash size={14} />
          QT-418273
        </p>

        <GroupTitle>Client Details</GroupTitle>
        <div className="space-y-2">
          {[
            [UserRound, "Sri Lakshmi Traders"],
            [Phone, "98765 43210"],
          ].map(([Icon, v]) => {
            const I = Icon as LucideIcon;
            return (
              <div
                key={v as string}
                className="flex items-center gap-2 rounded-[10px] px-3 py-[11px] text-[14px]"
                style={{ background: SURFACE }}
              >
                <I size={17} color={LIGHT} />
                {v as string}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between">
          <GroupTitle>Services</GroupTitle>
          <span className="text-[11px] font-bold mt-3" style={{ color: LIGHT }}>
            2 items
          </span>
        </div>
        <div className="space-y-2.5">
          {lines.map(([name, qty, amount], i) => (
            <div
              key={name}
              className="rounded-2xl border-[1.5px] px-3 py-2.5 flex items-center gap-2.5"
              style={{ borderColor: BORDER }}
            >
              <span
                className="w-[22px] h-[22px] rounded-lg flex items-center justify-center text-[11px] font-bold shrink-0"
                style={{ background: P_SOFT, color: P }}
              >
                {i + 1}
              </span>
              <span className="flex-1 text-[13px] leading-tight">
                {name}
                <span className="block text-[11px] mt-0.5" style={{ color: LIGHT }}>
                  Qty {qty}
                </span>
              </span>
              <span className="text-[14px] font-bold">{amount}</span>
            </div>
          ))}
        </div>
        <p className="flex items-center gap-1.5 mt-3 text-[13px] font-bold" style={{ color: P }}>
          <Plus size={16} />
          Add another service
        </p>

        <div className="mt-5 rounded-2xl p-4" style={{ background: SURFACE }}>
          {[
            ["Subtotal", "₹28,000"],
            ["Tax (18%)", "₹5,040"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between text-[13px] mb-1.5">
              <span style={{ color: LIGHT }}>{k}</span>
              <span className="font-bold">{v}</span>
            </div>
          ))}
          <div className="mt-2.5 rounded-xl px-3.5 py-3 flex items-center justify-between text-white" style={{ background: TEXT }}>
            <span className="text-[12px] font-bold tracking-[0.08em]">TOTAL</span>
            <span className="display text-[21px]">₹33,040</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2.5 px-4 pt-3 pb-5 border-t" style={{ borderColor: BORDER }}>
        <span className="w-[54px] h-[54px] rounded-[14px] bg-[#25D366] flex items-center justify-center text-white">
          <WhatsAppGlyph />
        </span>
        <span
          className="flex-1 h-[54px] rounded-[14px] flex items-center justify-center gap-2 text-white text-[15px] font-bold"
          style={{ background: P }}
        >
          Generate &amp; Share PDF
          <Share2 size={17} />
        </span>
      </div>
    </div>
  );
}

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
    </svg>
  );
}

/* ---------- Lasan Hub: "Which one are you?" ---------- */

/* Lasan Hub's own theme (theme/colors.ts there), not Lasan Mart's */
const HUB = {
  text: "#16121F",
  mid: "#5C5670",
  light: "#6E6983",
  border: "#E8E5EF",
};

/* AuthScreen.tsx and data/roles.ts in Lasan Hub, with Freelancer chosen */
const HUB_ROLES: [LucideIcon, string, string, string, [string, string], string][] = [
  [UserStar, "BRAND DEALS", "Influencer", "Instagram, YouTube, city pages", ["#B82E7C", "#561A86"], "#C13584"],
  [Store, "CAMPAIGN ORDERS", "Vendor", "Hoardings, print, events, field teams", ["#0B8F68", "#04503A"], "#0EA97A"],
  [Laptop, "PAID GIGS", "Freelancer", "Photo, video, marketing, software development", ["#2F6FE6", "#1B3A8F"], "#3A86FF"],
];
const HUB_CHOSEN = 2;
const HUB_ACCENT = HUB_ROLES[HUB_CHOSEN][5];

export function HubScreen() {
  return (
    <div className="device-ui bg-white flex flex-col" style={{ color: HUB.text }}>
      <StatusBar />
      {/* The app scrolls here. A little tighter at the top than the app
          (pt 40) so "Already registered?" clears the phone's corner; the
          verify line below it sits under the fold, as on a real phone */}
      <div className="flex-1 flex flex-col px-[19px] pt-6 pb-5">
        <p
          className="mx-[5px] mb-3 text-[11px] font-bold tracking-[0.22em]"
          style={{ color: HUB.light }}
        >
          ONE LAST THING
        </p>
        <p className="mx-[5px] mb-[26px] text-[34px] leading-[42px] font-bold tracking-[-0.03em]">
          Which one
          <br />
          <span style={{ color: HUB_ACCENT }}>are you?</span>
        </p>

        <div className="space-y-2">
          {HUB_ROLES.map(([Icon, tag, title, sub, [from, to], accent], i) => {
            const on = i === HUB_CHOSEN;
            return (
              <div
                key={title}
                className="rounded-[25px] border-2 p-[3px]"
                style={{
                  borderColor: on ? accent : "transparent",
                  opacity: on ? 1 : 0.5,
                  transform: on ? "scale(1.02)" : undefined,
                }}
              >
                <div
                  className="relative overflow-hidden rounded-[20px] min-h-[96px] px-4 py-3.5 flex items-center text-white shadow-[0_6px_12px_rgba(0,0,0,0.18)]"
                  style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
                >
                  <span className="absolute -top-[50px] -right-[30px] w-[130px] h-[130px] rounded-full bg-white/10" />
                  <span className="absolute -top-[30px] -left-10 w-[70px] h-[200px] bg-white/5 rotate-[22deg]" />
                  <span className="relative w-[50px] h-[50px] rounded-2xl bg-white/16 border border-white/28 flex items-center justify-center shrink-0 mr-3.5">
                    <Icon size={24} />
                  </span>
                  <span className="relative flex-1">
                    <span className="inline-block rounded-[5px] bg-white/16 px-1.5 py-0.5 mb-[5px] text-[9px] font-bold tracking-[0.09em] text-white/90">
                      {tag}
                    </span>
                    <span className="block text-[17px] font-bold tracking-[-0.02em] mb-0.5">
                      {title}
                    </span>
                    <span className="block text-[12px] leading-[17px] text-white/78">{sub}</span>
                  </span>
                  <span
                    className="relative w-[30px] h-[30px] rounded-full border-2 flex items-center justify-center shrink-0 ml-2.5"
                    style={{
                      borderColor: on ? "#fff" : "rgba(255,255,255,0.55)",
                      background: on ? "#fff" : "transparent",
                      color: to,
                    }}
                  >
                    {on && <Check size={17} strokeWidth={3} />}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <span className="flex-1 min-h-3" />

        <div
          className="mx-[5px] min-h-[56px] rounded-[17px] flex items-center justify-center gap-2 text-white text-[16px] font-semibold"
          style={{ background: HUB_ACCENT }}
        >
          Continue as Freelancer
          <ArrowRight size={18} />
        </div>
        <div
          className="mx-[5px] mt-2.5 min-h-[52px] rounded-[17px] border flex items-center justify-center gap-[9px] text-[14px] font-semibold"
          style={{ borderColor: HUB.border }}
        >
          <GoogleGlyph />
          Continue with Google
        </div>
        <p
          className="min-h-[44px] flex items-center justify-center gap-[7px] text-[13px]"
          style={{ color: HUB.mid }}
        >
          <UserCheck size={15} />
          <span>
            Already registered?{" "}
            <span className="font-semibold" style={{ color: P }}>
              Sign in
            </span>
          </span>
        </p>
        <p className="text-center text-[12px] mt-1" style={{ color: HUB.light }}>
          We&apos;ll verify your number before your profile goes live
        </p>
      </div>
    </div>
  );
}

/** What each screen shows, for screen readers */
export const SCREEN_LABELS = {
  home: "Lasan Mart Home screen: a greeting card, the Business Ideas banner, then Online and Offline Marketing services with their artwork",
  offline: "Offline Marketing screen: all 15 offline services, from Hoardings and LED Boards to Exhibitions, each with its picture",
  hoardings: "Hoarding details screen: a front-lit billboard on VV Mahal Road, Tirupati, at ₹85,000 a month, with a 3, 6, 9 or 12 month picker and a Request this hoarding button",
  tools: "Lasan Tools screen: Quotation Generation (free), Attendance Management and Customised CRM",
  ideas: "Business Ideas screen showing the Restaurants & Cafes playbook",
  talent: "Hire a Freelancer screen: seven services, from iPhone Photography and drone shoots to Software Development, each with its picture",
  vibes: "Lasan Vibes, a full-screen short-video feed from local businesses",
  quote: "New Quotation screen with line items, 18% tax and a Generate & Share PDF button",
  hub: "Lasan Mart Hub sign-up asking whether you are an Influencer, Vendor or Freelancer",
};
