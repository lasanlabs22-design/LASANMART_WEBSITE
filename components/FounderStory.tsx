import Image from "next/image";
import {
  Check,
  ClipboardList,
  IndianRupee,
  Layers,
  PhoneOff,
  Store,
  X,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import ScaledScreen from "./ScaledScreen";
import { HomeScreen } from "./AppScreens";
import { PLAY_STORE_URL } from "@/lib/site";

/**
 * The founder's story and the problems Lasan Mart was built to end, beside
 * a photo of her leaning on a big phone showing the app's Home screen,
 * with the Google Play and App Store buttons under it. Every "with Lasan
 * Mart" here is something the app and the rest of the site already promise.
 *
 * The photo's green screen is cut out (transparent) and the drawn screen
 * sits behind it, so her hand, which rests over the screen's top-right
 * corner, stays in front. SCREEN is that green area in the 1122×1402
 * photo, grown 2px all round (the phone's frame covers the overlap).
 */
const PHOTO = { src: "/founder/sreelatha-phone.webp", w: 1122, h: 1402 };
const SCREEN = { x: 162, y: 397, w: 387, h: 897 };
/* The screen's height when drawn 360 wide */
const SCREEN_H = Math.round((360 * SCREEN.h) / SCREEN.w);
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

const PAIRS: [LucideIcon, string, string, LucideIcon, string, string][] = [
  [
    Layers,
    "Five vendors for one campaign",
    "A printer for the flex, someone else for Instagram, an agency for ads, and nobody who answers for all of it.",
    Store,
    "One app, one team",
    "Thirty services in one place, and one team that plans the work and sees it through.",
  ],
  [
    IndianRupee,
    "No idea what it should cost",
    "Every quote is different, and there's no way to tell which one is fair until the money is gone.",
    Check,
    "A plan and a price first",
    "Our team calls you back with a plan and a price. You pay only for work you approve.",
  ],
  [
    PhoneOff,
    "Chasing people for updates",
    "Calling again and again just to find out whether the hoarding is up or the shoot is booked.",
    ClipboardList,
    "Every step in My Requests",
    "See where your request is at any time, and get a notification when it moves on.",
  ],
];

export default function FounderStory() {
  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 lg:gap-14 items-center mt-12 sm:mt-16">
      {/* Her story, and what changed */}
      <div className="order-2 lg:order-1">
        <Reveal>
          <p className="text-[17px] sm:text-[18px] leading-relaxed" style={{ color: "var(--muted)" }}>
            Working with shops, clinics, schools and restaurants across
            Tirupati at Lasan Media Works, Sreelatha kept hearing the same
            three problems. Good businesses were losing time and money just
            trying to get noticed. So she built Lasan Mart to take that weight
            off them.
          </p>
        </Reveal>

        <ul className="mt-7 space-y-3">
          {PAIRS.map(([PainIcon, pain, painBody, ReliefIcon, relief, reliefBody], i) => (
            <li key={pain}>
              <Reveal delay={0.08 + i * 0.08}>
                <div
                  className="grid sm:grid-cols-2 rounded-2xl overflow-hidden border bg-white"
                  style={{ borderColor: "var(--line)" }}
                >
                  <div className="p-4 flex gap-3" style={{ background: "#FBF8F4" }}>
                    <span
                      aria-hidden
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: "rgba(217,48,37,0.09)", color: "#C0392B" }}
                    >
                      <PainIcon size={17} />
                    </span>
                    <span>
                      <span className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em]" style={{ color: "#C0392B" }}>
                        <X size={11} strokeWidth={3} aria-hidden />
                        Before
                      </span>
                      <span className="block text-[15px] font-semibold mt-1">{pain}</span>
                      <span className="block text-[13.5px] leading-relaxed mt-1" style={{ color: "var(--muted)" }}>
                        {painBody}
                      </span>
                    </span>
                  </div>
                  <div
                    className="p-4 flex gap-3 border-t sm:border-t-0 sm:border-l"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <span
                      aria-hidden
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white"
                      style={{ background: "#5F259F" }}
                    >
                      <ReliefIcon size={17} />
                    </span>
                    <span>
                      <span className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em]" style={{ color: "#5F259F" }}>
                        <Check size={11} strokeWidth={3} aria-hidden />
                        With Lasan Mart
                      </span>
                      <span className="block text-[15px] font-semibold mt-1">{relief}</span>
                      <span className="block text-[13.5px] leading-relaxed mt-1" style={{ color: "var(--muted)" }}>
                        {reliefBody}
                      </span>
                    </span>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.3}>
          <div className="mt-7 flex items-center gap-3">
            <span className="w-1 self-stretch rounded-full" style={{ background: "#5F259F" }} />
            <span>
              <span className="block display text-[22px]">Sreelatha Royal</span>
              <span className="block text-[14px] mt-0.5" style={{ color: "var(--muted)" }}>
                Founder, Lasan Mart · Founder &amp; CMO, Lasan Media Works
              </span>
            </span>
          </div>
        </Reveal>
      </div>

      {/* Her, leaning on the phone, and where to get the app */}
      <Reveal delay={0.1} className="order-1 lg:order-2">
        <div className="mx-auto w-full max-w-[580px]">
          <div
            className="relative rounded-[32px] overflow-hidden shadow-[0_30px_70px_rgba(46,16,101,0.18)]"
            style={{ aspectRatio: `${PHOTO.w} / ${PHOTO.h}`, background: "#E6DCFA" }}
          >
            <ScaledScreen
              className="absolute"
              style={{
                left: pct(SCREEN.x, PHOTO.w),
                top: pct(SCREEN.y, PHOTO.h),
                width: pct(SCREEN.w, PHOTO.w),
                height: pct(SCREEN.h, PHOTO.h),
              }}
            >
              <HomeScreen height={SCREEN_H} />
            </ScaledScreen>

            <Image
              src={PHOTO.src}
              alt="Sreelatha Royal, founder of Lasan Mart, leaning on a giant phone showing the Lasan Mart Home screen"
              fill
              sizes="(min-width: 1024px) 580px, 92vw"
              className="object-cover pointer-events-none select-none"
              draggable={false}
            />
          </div>

          {/* The stores, side by side */}
          <div className="grid grid-cols-2 gap-3 mt-5">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[60px] sm:h-16 rounded-2xl flex items-center justify-center gap-2.5 sm:gap-3 px-3 text-white transition hover:-translate-y-0.5"
              style={{ background: "var(--ink)" }}
            >
              <PlayGlyph />
              <span className="text-left leading-tight">
                <span className="block text-[10px] sm:text-[11px] font-bold tracking-[0.08em] opacity-75">
                  GET IT ON
                </span>
                <span className="block text-[15px] sm:text-[17px] font-semibold">Google Play</span>
              </span>
            </a>
            <div
              aria-label="Launching soon on the App Store"
              className="h-[60px] sm:h-16 rounded-2xl flex items-center justify-center gap-2.5 sm:gap-3 px-3 border-[1.5px]"
              style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
            >
              <AppleGlyph />
              <span className="text-left leading-tight">
                <span className="block text-[10px] sm:text-[11px] font-bold tracking-[0.08em]" style={{ color: "var(--muted)" }}>
                  LAUNCHING SOON ON
                </span>
                <span className="block text-[15px] sm:text-[17px] font-semibold">App Store</span>
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden>
      <path d="M4 2.5 14.2 12 4 21.5a1.6 1.6 0 0 1-.6-1.3V3.8c0-.5.2-1 .6-1.3Z" fill="#00D7FE" />
      <path d="M17.6 8.6 14.2 12 4 2.5c.4-.3 1-.4 1.6-.1l12 6.2Z" fill="#00F076" />
      <path d="M17.6 15.4 5.6 21.6c-.6.3-1.2.2-1.6-.1L14.2 12l3.4 3.4Z" fill="#FF3A44" />
      <path d="m17.6 8.6 3 1.6c1.2.6 1.2 2.4 0 3l-3 1.6-3.4-3.4 3.4-3.4Z" fill="#FFD500" />
    </svg>
  );
}

function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" fill="currentColor" aria-hidden>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}
