import type { CSSProperties } from "react";
import { Suspense, useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Await, createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { formatCount } from "@/lib/drama-format";
import type { Drama } from "@/lib/drama-types";
import { getBrowseDramas } from "@/lib/dramas.functions";
import capturedCSS from "../styles/pages/index.css?raw";
import { HeroCarousel } from "../components/HeroCarousel";
import { useImportedSiteControls } from "../hooks/use-imported-site-controls";

const HOME_TITLE = "Shortical — Watch Free Vertical Short Dramas Online";
const HOME_DESCRIPTION =
  "Watch vertical short dramas on Shortical: trending series, romance, fantasy, revenge and more, one short episode at a time.";

// Same key as /browse, so both pages share one cached copy of the catalogue.
const catalogQuery = () => ({
  queryKey: ["browse-dramas"],
  queryFn: () => getBrowseDramas(),
  staleTime: 5 * 60 * 1000,
});

export const Route = createFileRoute("/")({
  // Not awaited: the header and hero render at once and the shelves stream in.
  loader: ({ context }) => ({
    catalog: context.queryClient.fetchQuery(catalogQuery()).catch((): Drama[] => []),
  }),
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESCRIPTION },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "data-site-import-popup-incomplete": "document-menu-ownership", "data-site-import-responsive-incomplete": "class-range-budget" } } },
  component: Index,
});

function Index() {
  const { catalog } = Route.useLoaderData();
  useImportedLayout();
  useImportedSiteControls();
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{[data-site-import-svg-default-fit=\"contain\"]{object-fit:contain}}"}</style>
      <div className={"[&]:text-center [width:100%]"} id="root">
        <div className={"\x62g-[#\x30a0a0a] [min-height:100vh]"}>
          <ImportedHeader />
          <div>
            <div className={"pt-20 \x6dd:\x70t-[\x3120px] pb-12 \x6dd:\x70b-[\x348px] [&]:relative [&]:select-none [overflow:hidden] [width:100%]"} style={{ background: "linear-gradient(rgb(10, 10, 10) 0%, rgb(16, 8, 24) 50%, rgb(10, 10, 10) 100%)" }}>
              <div className={"\x2dtranslate-x-1/\x32 rounded-full \x62lur-[\x380px] pointer-events-none [&]:absolute [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [left:50%] w-[476px] top-[30%]"} style={{ height: "271.8px", background: "radial-gradient(rgba(247, 3, 103, 0.25) 0%, transparent 70%)" }} />
              <HeroCarousel />
            </div>
          </div>
          <main className={"max-w-[1640px] \x6dx-auto \x70x-4 \x6dd:\x70x-[\x34vw] \x73pace-y-8 \x6dd:\x73pace-y-10 [padding-bottom:4rem] [padding-top:1.5rem]"}>
            <Suspense fallback={<ShelfSkeleton />}>
              <Await promise={catalog}>{(dramas) => <HomeShelves dramas={dramas} />}</Await>
            </Suspense>
          </main>
          <footer className={"\x62g-[#\x30b0b0f] \x62order-t \x62order-white/\x35 \x66ont-poppins [&]:text-left"}>
            <div className={"max-w-[1640px] \x6dx-auto \x70x-5 \x6dd:\x70x-[\x34vw] [padding-bottom:2.5rem] [padding-top:3.5rem]"}>
              <div className={"flex flex-col \x6dd:\x66lex-row gap-8 mb-10 \x62order-b \x62order-white/\x35 [padding-bottom:2.5rem] [@media(min-width:768px)]:items-end [@media(min-width:768px)]:justify-between"}>
                <div>
                  <div className="flex items-center [gap:0.625rem]">
                    <img className="h-8" alt="" src="/site-assets/f1150b36b175c0b7-ac098b9862896117b92119f9ca8cabee.png" data-site-import-svg-default-fit="contain" />
                    <span className={"text-white \x66ont-bold \x74ext-xl [letter-spacing:-0.025em]"}>Shortical</span>
                  </div>
                  <p className={"mt-3 \x74ext-white/\x350 \x74ext-sm \x6ceading-relaxed [max-width:80%]"}>Shortical is your go-to streaming app for premium short dramas, made to watch anytime, anywhere.</p>
                </div>
                <div className="flex items-center gap-2">
                  <a className={"w-10 h-10 flex items-center justify-center rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 transition-all no-underline"} aria-label="Facebook" href="https://facebook.com/shortical" rel="noopener noreferrer" target="_blank">
                    <svg className={"h-[18px] [&]:w-[18px]"} aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a className={"w-10 h-10 flex items-center justify-center rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 transition-all no-underline"} aria-label="Instagram" href="https://instagram.com/shortical" rel="noopener noreferrer" target="_blank">
                    <svg className={"h-[18px] [&]:w-[18px]"} aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </a>
                  <a className={"w-10 h-10 flex items-center justify-center rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 transition-all no-underline"} aria-label="YouTube" href="https://www.youtube.com/@Shorticalapp" rel="noopener noreferrer" target="_blank">
                    <svg className={"h-[18px] [&]:w-[18px]"} aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                  <a className={"w-10 h-10 flex items-center justify-center rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 transition-all no-underline"} aria-label="TikTok" href="https://www.tiktok.com/@shorticalapp" rel="noopener noreferrer" target="_blank">
                    <svg className={"h-[18px] [&]:w-[18px]"} aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                    </svg>
                  </a>
                </div>
              </div>
              <div className={"grid grid-cols-2 gap-8 \x6dd:\x67rid-cols-4 \x6dd:\x67ap-10 \x6cg:\x67rid-cols-5"}>
                <div>
                  <h3 className={"text-white \x66ont-semibold \x74ext-xs mb-5 [&]:uppercase [letter-spacing:0.2em]"}>Watch</h3>
                  <ul className={"\x73pace-y-3"}>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="/browse">All series</a>
                    </li>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="/genres">Browse by genre</a>
                    </li>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="/sitemap">Site index</a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className={"text-white \x66ont-semibold \x74ext-xs mb-5 [&]:uppercase [letter-spacing:0.2em]"}>About</h3>
                  <ul className={"\x73pace-y-3"}>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="/newsroom">Newsroom</a>
                    </li>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="/terms-of-service">Terms of Service</a>
                    </li>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="/privacy-policy">Privacy Policy</a>
                    </li>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="/subscription-policy">Subscription Policy</a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className={"text-white \x66ont-semibold \x74ext-xs mb-5 [&]:uppercase [letter-spacing:0.2em]"}>Support</h3>
                  <ul className={"\x73pace-y-3"}>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="mailto:support@shortical.com">Contact Us</a>
                    </li>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="/leave-review">Leave a Review</a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className={"text-white \x66ont-semibold \x74ext-xs mb-5 [&]:uppercase [letter-spacing:0.2em]"}>Opportunities</h3>
                  <ul className={"\x73pace-y-3"}>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="/publishing">Publish with us ($100m)</a>
                    </li>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="/license-your-face">License Your Face</a>
                    </li>
                    <li>
                      <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="/jobs">Jobs</a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className={"text-white \x66ont-semibold \x74ext-xs mb-5 [&]:uppercase [letter-spacing:0.2em]"}>Get the App</h3>
                  <div className={"flex [&]:items-start [gap:0.75rem]"}>
                    <div className={"hidden \x6dd:\x66lex shrink-0 h-[84px] rounded-lg \x62g-white items-center justify-center [&]:w-[84px] [padding:0.375rem]"}>
                      <img className={"h-full [&]:object-contain [width:100%]"} alt="Scan to download" src="/site-assets/8a8fb7bc895ff33b.png" />
                    </div>
                    <div className="flex flex-col gap-2 [min-width:0px]">
                      <a className={"flex items-center gap-2 rounded-md \x62g-white/[\x30.\x306] \x68over:\x62g-white/\x310 \x62order \x62order-white/\x310 transition-colors no-underline [padding-bottom:0.375rem] [padding-left:0.625rem] [padding-right:0.625rem] [padding-top:0.375rem]"} href="https://apps.apple.com/us/app/shortical-stream-dramas-tv/id6745260515" rel="noopener noreferrer" target="_blank">
                        <svg className="w-4 h-4 text-white" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                        </svg>
                        <div className={"\x6ceading-tight"}>
                          <div className={"text-[9px] \x74ext-white/\x350"}>Download on</div>
                          <div className={"\x74ext-xs text-white \x66ont-semibold"}>App Store</div>
                        </div>
                      </a>
                      <a className={"flex items-center gap-2 rounded-md \x62g-white/[\x30.\x306] \x68over:\x62g-white/\x310 \x62order \x62order-white/\x310 transition-colors no-underline [padding-bottom:0.375rem] [padding-left:0.625rem] [padding-right:0.625rem] [padding-top:0.375rem]"} href={"https://play.google.com/store/apps/details?id=shortical.com&hl=en"} rel="noopener noreferrer" target="_blank">
                        <svg className="w-4 h-4" aria-hidden="true" viewBox="0 0 24 24">
                          <path d="M3.6 2.4c-.4.4-.6.9-.6 1.7v15.8c0 .8.2 1.4.6 1.7l.1.1 8.9-8.9V12L3.6 2.4z" fill="#EA4335" />
                          <path d="M15.5 15.9l-2.9-2.9v-.2l2.9-2.9.1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.6 1.8z" fill="#FBBC04" />
                          <path d="M15.6 15.8l-3-3L3.6 21.6c.3.4.9.4 1.5.1l10.5-5.9" fill="#34A853" />
                          <path d="M15.6 9.8L5.1 3.9c-.6-.3-1.2-.3-1.5.1l9 9 3-3.2z" fill="#4285F4" />
                        </svg>
                        <div className={"\x6ceading-tight"}>
                          <div className={"text-[9px] \x74ext-white/\x350"}>Get it on</div>
                          <div className={"\x74ext-xs text-white \x66ont-semibold"}>Google Play</div>
                        </div>
                      </a>
                    </div>
                  </div>
                  <p className={"mt-3 \x74ext-white/\x335 text-[11px] \x6ceading-relaxed hidden \x6dd:\x62lock"}>Scan the QR to get the Shortical app on your phone.</p>
                </div>
              </div>
            </div>
            <div className={"\x62order-t \x62order-white/\x35"}>
              <div className={"max-w-[1640px] \x6dx-auto \x70x-5 \x6dd:\x70x-[\x34vw] flex flex-col \x6dd:\x66lex-row items-center justify-between gap-2 [padding-bottom:1.25rem] [padding-top:1.25rem]"}>
                <p className={"\x74ext-white/\x335 \x74ext-xs"}>© 2026 Shortical™. All Rights Reserved.</p>
                <div className="flex items-center [gap:1.25rem]">
                  <a className={"\x74ext-white/\x335 \x74ext-xs \x68over:\x74ext-white/\x370 transition-colors no-underline"} href="/privacy-policy">Privacy</a>
                  <a className={"\x74ext-white/\x335 \x74ext-xs \x68over:\x74ext-white/\x370 transition-colors no-underline"} href="/terms-of-service">Terms</a>
                  <a className={"\x74ext-white/\x335 \x74ext-xs \x68over:\x74ext-white/\x370 transition-colors no-underline"} href="mailto:support@shortical.com">Contact</a>
                </div>
              </div>
            </div>
          </footer>
          <div className={"fixed bottom-4 right-4 left-4 \x73m:\x6ceft-auto \x73m:\x62ottom-6 \x73m:\x72ight-6 w-auto \x73m:\x77-[\x3420px] \x64uration-300 max-w-[calc(-2rem_+_100vw)] [z-index:70]"} aria-label="Cookie notice" role="dialog">
            <div className={"rounded-2xl \x62g-[#\x31a1a1d] \x62order \x62order-white/\x310 \x73hadow-2xl p-5 \x6dd:\x70-6 [&]:relative [&]:text-left"}>
              <div className={"flex justify-between mb-2 [&]:items-start [gap:1rem]"}>
                <h3 className={"text-white \x66ont-bold \x74ext-base"}>Cookie</h3>
                <button className={"h-6 flex items-center justify-center rounded-full \x74ext-white/\x360 \x68over:\x62g-white/\x310 \x68over:\x74ext-white transition-colors shrink-0 -mt-0.5 -mr-1 [width:1.5rem]"} aria-label="Close" type="button">
                  <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
              <p className={"\x74ext-white/\x365 text-[13px] \x6ceading-relaxed"}>This website may automatically collect information from you, through cookies to automatically collect information, measure and analyze how you use the Platform, including which pages you view most often and how you interact with content, enhance your experience using the Platform, improve the Platform, provide you with advertising, and measure the effectiveness of advertisements and other content. By clicking "Accept All", you agree to our use of cookies. To learn more, you may read our <a className={"\x74ext-[#\x35ea1ff] \x68over:\x75nderline"} href="/privacy-policy">Privacy Policy</a> and <a className={"\x74ext-[#\x35ea1ff] \x68over:\x75nderline"} href="/privacy-policy">Cookie Policies</a>.</p>
              <div className={"mt-4 flex [&]:justify-end"}>
                <button className={"\x70x-6 \x70y-2.\x35 \x62g-white \x68over:\x62g-white/\x390 text-black \x74ext-sm \x66ont-semibold rounded-full \x61ctive:\x73cale-95 transition-all"} type="button">Accept All</button>
              </div>
            </div>
          </div>
          <div className={"[&]:fixed [inset:0px] [z-index:9998] [&]:pointer-events-none [transition:opacity_0.3s]"} style={{ backgroundColor: "rgba(0, 0, 0, 0.55)", opacity: "0" }} />
          <div className={"[&]:fixed [top:0px] [right:0px] [bottom:0px] w-[360px] [z-index:9999] [transition:transform_0.3s_ease-out] [overflow-y:auto] [&]:flex-col"} style={{ background: "linear-gradient(rgb(20, 10, 36) 0%, rgb(10, 10, 10) 55%)", transform: "translateX(100%)", display: "flex" }} aria-hidden="true">
            <div className={"flex items-center justify-between \x70x-5 [padding-bottom:1rem] [padding-top:1.25rem]"}>
              <div className="flex items-center gap-2">
                <img className="h-7" alt="" src="/site-assets/f1150b36b175c0b7-ac098b9862896117b92119f9ca8cabee.png" data-site-import-svg-default-fit="contain" />
                <span className={"text-white \x66ont-bold \x74ext-lg"}>Shortical</span>
              </div>
              <button className={"h-9 flex items-center justify-center rounded-full \x62g-white/\x35 \x68over:\x62g-white/\x310 transition-colors [width:2.25rem]"} aria-label="Close menu" type="button">
                <svg className={"w-5 h-5 \x74ext-white/\x380"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
            <div className={"\x70x-3 [padding-top:0.5rem]"}>
              <div className={"text-[11px] \x74ext-white/\x340 \x66ont-semibold [&]:uppercase [letter-spacing:0.15em] [padding-bottom:0.5rem] [padding-left:0.5rem] [padding-right:0.5rem]"}>Browse</div>
              <button className={"flex items-center justify-between \x70x-3 \x70y-3.\x35 text-white text-[15px] \x66ont-medium \x68over:\x62g-white/\x35 rounded-lg transition-colors [width:100%]"} type="button">
                <span>Home</span>
                <svg className={"w-5 h-5 \x74ext-white/\x330"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className={"flex items-center justify-between \x70x-3 \x70y-3.\x35 text-white text-[15px] \x66ont-medium \x68over:\x62g-white/\x35 rounded-lg transition-colors [width:100%]"} type="button">
                <span>License Your Face</span>
                <svg className={"w-5 h-5 \x74ext-white/\x330"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className={"flex items-center justify-between \x70x-3 \x70y-3.\x35 text-white text-[15px] \x66ont-medium \x68over:\x62g-white/\x35 rounded-lg transition-colors [width:100%]"} type="button">
                <span>Publish with us</span>
                <svg className={"w-5 h-5 \x74ext-white/\x330"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className={"flex items-center justify-between \x70x-3 \x70y-3.\x35 text-white text-[15px] \x66ont-medium \x68over:\x62g-white/\x35 rounded-lg transition-colors [width:100%]"} type="button">
                <span>Jobs</span>
                <svg className={"w-5 h-5 \x74ext-white/\x330"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className={"flex items-center justify-between \x70x-3 \x70y-3.\x35 text-white text-[15px] \x66ont-medium \x68over:\x62g-white/\x35 rounded-lg transition-colors [width:100%]"} type="button">
                <span>Newsroom</span>
                <svg className={"w-5 h-5 \x74ext-white/\x330"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
            <div className={"\x6dy-2 h-px \x62g-white/\x35 [margin-left:1.25rem] [margin-right:1.25rem]"} />
            <div className={"\x70x-3 [padding-bottom:1.5rem] [padding-top:0.5rem]"}>
              <div className={"text-[11px] \x74ext-white/\x340 \x66ont-semibold [&]:uppercase [letter-spacing:0.15em] [padding-bottom:0.5rem] [padding-left:0.5rem] [padding-right:0.5rem]"}>Account</div>
              <button className={"flex items-center \x70x-3 \x70y-3.\x35 text-white text-[15px] \x66ont-medium \x68over:\x62g-white/\x35 rounded-lg transition-colors disabled:opacity-50 [gap:0.75rem] [width:100%]"} type="button">
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" fill="#FFC107" />
                  <path d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" fill="#FF3D00" />
                  <path d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" fill="#4CAF50" />
                  <path d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" fill="#1976D2" />
                </svg>
                <span className={"[&]:flex-1 [&]:text-left"}>Continue with Google</span>
              </button>
              <button className={"flex items-center \x70x-3 \x70y-3.\x35 text-white text-[15px] \x66ont-medium \x68over:\x62g-white/\x35 rounded-lg transition-colors disabled:opacity-50 [gap:0.75rem] [width:100%]"} role="menuitem" type="button"><svg className="w-5 h-5 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /><rect x="2" y="4" width="20" height="16" rx="2" /></svg>Sign in with email</button>
              <button className={"flex items-center \x70x-3 \x70y-3.\x35 text-white text-[15px] \x66ont-medium \x68over:\x62g-white/\x35 rounded-lg transition-colors [gap:0.75rem] [width:100%]"} type="button">
                <svg className={"w-5 h-5 \x74ext-white/\x370"} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className={"[&]:flex-1 [&]:text-left"}>History</span>
                <svg className={"w-5 h-5 \x74ext-white/\x330"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
            <div className={"mt-auto \x70x-5 [padding-bottom:1.5rem]"}>
              <a className={"flex items-center justify-between rounded-xl \x70x-4 \x70y-3 no-underline [gap:0.75rem]"} style={{ background: "linear-gradient(135deg, rgb(247, 3, 103) 0%, rgb(122, 15, 255) 100%)" }} href="https://w2a.shortical.com/o2gt" rel="noopener noreferrer" target="_blank">
                <div>
                  <div className={"text-white \x66ont-bold \x74ext-sm"}>Get the App</div>
                  <div className={"\x74ext-white/\x380 text-[11px]"}>Watch on mobile</div>
                </div>
                <svg className="w-5 h-5 text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ImportedHeader() {
  return (
    <header className={"fixed top-0 \x69nset-x-0 z-50 transition-all \x64uration-300 \x62g-linear-to-b \x66rom-black/\x380 \x74o-transparent"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"bg-[#0a0a0a]/95\",\"backdrop-blur-md\",\"shadow-lg\"],\"removed\":[\"bg-gradient-to-b\",\"from-black/80\",\"to-transparent\"],\"threshold\":648},\"mobile\":{\"added\":[\"bg-[#0a0a0a]/95\",\"backdrop-blur-md\",\"shadow-lg\"],\"removed\":[\"bg-gradient-to-b\",\"from-black/80\",\"to-transparent\"],\"threshold\":633}}"}>
      <div className={"max-w-[1640px] \x6dx-auto flex items-center justify-between \x70x-4 \x6dd:\x70x-[\x34vw] h-14 \x6dd:\x68-16"}>
        <div className="flex items-center gap-10 shrink-0">
          <button className="flex items-center gap-2 shrink-0" type="button">
            <img className={"h-7 \x6dd:\x68-8"} alt="" src="/site-assets/f1150b36b175c0b7-ac098b9862896117b92119f9ca8cabee.png" data-site-import-svg-default-fit="contain" />
            <span className={"text-white \x66ont-bold \x74ext-lg \x6dd:\x74ext-xl hidden \x73m:\x62lock"}>Shortical</span>
          </button>
          <nav className={"hidden \x6dd:\x66lex items-center gap-7"}>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-[#\x6670367]"} type="button">Home</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">Browse</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">Genres</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">License Your Face</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">Publish with us</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">Jobs</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">Newsroom</button>
          </nav>
        </div>
        <div className={"hidden \x6dd:\x66lex items-center gap-1"}>
          <button className={"flex flex-col items-center justify-center w-11 h-11 \x68over:\x62g-white/\x310 rounded-full transition-colors"} aria-label="History" type="button">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className={"w-11 h-11 flex items-center justify-center \x68over:\x62g-white/\x310 rounded-full transition-colors"} aria-label="Sign in" type="button">
            <div className={"w-8 h-8 rounded-full \x62g-linear-to-br \x66rom-[#\x6670367] \x74o-[#\x37a0fff] flex items-center justify-center"}>
              <svg className="w-4 h-4 text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          </button>
        </div>
        <div className={"flex \x6dd:\x68idden items-center gap-1 shrink-0"}>
          <button className={"flex items-center justify-center w-10 h-10 \x68over:\x62g-white/\x310 rounded-full transition-colors"} aria-label="Menu" type="button">
            <img className="w-5 h-5" alt="" src="/site-assets/664672076f1b3ef2-7638ad796750b3bf42e5cdfbea09842c.png" data-site-import-svg-default-fit="contain" />
          </button>
        </div>
      </div>
    </header>
  );
}

const WATCHLIST_KEY = "shortical-watchlist";
const SHELF_LIMIT = 18;
const IDLE_BUTTON = "h-9 flex items-center justify-center rounded-md transition-colors bg-white/10 text-white hover:bg-white/20 [width:2.25rem]";
const SAVED_BUTTON = "h-9 flex items-center justify-center rounded-md transition-colors bg-[#f70367] text-white hover:bg-[#d9025a] [width:2.25rem]";
const CARD_WIDTH = "w-[30%] \x73m:\x77-[\x322%] \x6dd:\x77-[\x316%] \x6cg:\x77-[\x313%] shrink-0";

// One entry per shelf. A shelf lists the dramas carrying any of its tags and hides itself when none do.
const GENRE_SHELVES: { title: string; tags: string[] }[] = [
  { title: "Against All Odds", tags: ["Counterattack", "Comeback", "Underdog Rise"] },
  { title: "Betrayal", tags: ["Betrayal", "Revenge"] },
  { title: "Billionaire", tags: ["Billionaire", "CEO"] },
  { title: "Contract Marriage", tags: ["Contract Lover", "Contract Marriage", "Marriage"] },
  { title: "Dark Romance", tags: ["Dark Romance", "Toxic Love", "Twisted", "Bitter Love"] },
  { title: "Fantasy", tags: ["Fantasy", "Werewolves", "Rebirth"] },
  { title: "Female Lead", tags: ["Female Lead", "Strong Female Lead"] },
  { title: "Forbidden Romance", tags: ["Forbidden Romance", "Forbidden Love"] },
  { title: "Mafia", tags: ["Mafia"] },
  { title: "Romance", tags: ["Romance"] },
];

// The backend's cover addresses end in a resize suffix ("@w=240&h=400") that the image host rejects.
function posterSrc(poster: string): string {
  return poster.replace(/@w=\d+&h=\d+$/, "");
}

function readWatchlist(): string[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(WATCHLIST_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((slug): slug is string => typeof slug === "string") : [];
  } catch {
    return [];
  }
}

function HomeShelves({ dramas }: { dramas: Drama[] }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [saved, setSaved] = useState<string[]>([]);

  // Read after mount: the server has no watchlist, so reading it during render would mismatch.
  useEffect(() => setSaved(readWatchlist()), []);

  function toggleSaved(slug: string) {
    setSaved((current) => {
      const next = current.includes(slug) ? current.filter((s) => s !== slug) : [slug, ...current];
      try {
        window.localStorage.setItem(WATCHLIST_KEY, JSON.stringify(next));
      } catch {
        // Private browsing can refuse storage; the list still works until the page closes.
      }
      return next;
    });
  }

  if (dramas.length === 0) {
    return (
      <section className="py-16 text-center">
        <p className="text-white/70">The dramas couldn't be loaded right now.</p>
        <button
          className="mt-4 rounded-md bg-[#f70367] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d9025a]"
          onClick={() => {
            queryClient.removeQueries({ queryKey: catalogQuery().queryKey });
            void router.invalidate();
          }}
          type="button"
        >
          Try again
        </button>
      </section>
    );
  }

  const shelves = [
    { title: "My List", items: saved.flatMap((slug) => dramas.find((d) => d.slug === slug) ?? []) },
    { title: "Top Recommended", items: dramas.slice(0, SHELF_LIMIT) },
    ...GENRE_SHELVES.map(({ title, tags }) => ({
      title,
      items: dramas.filter((d) => d.genres.some((g) => tags.includes(g))).slice(0, SHELF_LIMIT),
    })),
  ].filter((shelf) => shelf.items.length > 0);

  return (
    <>
      {shelves.map((shelf) => (
        <DramaShelf key={shelf.title} title={shelf.title} items={shelf.items} saved={saved} onToggleSaved={toggleSaved} />
      ))}
    </>
  );
}

function DramaShelf({
  title,
  items,
  saved,
  onToggleSaved,
}: {
  title: string;
  items: Drama[];
  saved: string[];
  onToggleSaved: (slug: string) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);

  function step(direction: 1 | -1) {
    const node = scroller.current;
    if (node) node.scrollBy({ left: direction * node.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section className={"[&]:relative"}>
      <div className="flex items-center justify-between mb-3 [padding-left:0.25rem] [padding-right:0.25rem]">
        <h2 className={"text-white \x74ext-lg \x6dd:\x74ext-xl \x66ont-bold"}>{title}</h2>
        <div className="hidden md:flex items-center gap-2">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label={`Scroll ${title} ${direction === -1 ? "left" : "right"}`}
              onClick={() => step(direction)}
              type="button"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={direction === -1 ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div className={"group/row [&]:relative"}>
        <div ref={scroller} className={"flex gap-2 \x6dd:\x67ap-3 [overflow-x:auto] [padding-bottom:0.25rem] [scrollbar-width:none]"}>
          {items.map((drama) => (
            <DramaCard key={drama.slug} drama={drama} saved={saved.includes(drama.slug)} onToggleSaved={onToggleSaved} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DramaCard({
  drama,
  saved,
  onToggleSaved,
}: {
  drama: Drama;
  saved: boolean;
  onToggleSaved: (slug: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function share() {
    const url = new URL(`/drama/${encodeURIComponent(drama.slug)}`, window.location.origin).href;
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: drama.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch (error) {
      // Closing the share sheet is not a failure; anything else falls back to copying.
      if (error instanceof DOMException && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      } catch {
        window.prompt("Copy this link", url);
      }
    }
  }

  return (
          <div className={"w-[30%] \x73m:\x77-[\x322%] \x6dd:\x77-[\x316%] \x6cg:\x77-[\x313%] shrink-0"}>
            <div className={"group [&]:relative [width:100%]"}>
              <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                <Link className={"block h-full [&]:text-left [width:100%]"} aria-label={`Play ${drama.title}`} to="/drama/$slug" params={{ slug: drama.slug }}>
                  <img className={"h-full \x74ransition-transform \x64uration-300 \x67roup-hover:\x73cale-105 [&]:object-cover [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt={drama.title} decoding="async" loading="lazy" src={posterSrc(drama.poster)} />
                </Link>
                <div className={"hidden \x6dd:\x66lex \x69nset-x-0 h-[62%] \x62g-linear-to-b \x66rom-[#\x3141418]/\x395 \x74o-[#\x30a0a0d] flex-col \x74ranslate-y-full \x67roup-hover:\x74ranslate-y-0 \x74ransition-transform \x64uration-300 pointer-events-none \x67roup-hover:\x70ointer-events-auto [&]:absolute [&]:text-left [bottom:0px] [padding:0.75rem] [transition-property:transform] [transition-timing-function:cubic-bezier(0,0,0.2,1)]"}>
                  <div className={"\x74ext-white/\x350 text-[11px] \x66ont-medium"}>{drama.genres[0] ?? "Drama"}</div>
                  <p className={"mt-1.5 \x74ext-white/\x385 \x74ext-xs \x6ceading-snug \x6cine-clamp-4 [&]:flex-1 [-webkit-box-orient:vertical] [-webkit-line-clamp:4] [overflow:hidden]"}>{drama.description}</p>
                  <div className="mt-2.5 flex items-center [gap:0.375rem]">
                    <Link className={"flex items-center justify-center \x62g-[#\x6670367] \x68over:\x62g-[#\x649025a] text-white \x66ont-semibold \x74ext-sm \x70y-2 rounded-md \x61ctive:\x73cale-95 transition-all [&]:flex-1 [gap:0.375rem]"} aria-label={`Play ${drama.title}`} to="/drama/$slug" params={{ slug: drama.slug }}><svg className="h-3.5 [width:0.875rem]" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.84A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.27l9.344-5.891a1.5 1.5 0 000-2.538L6.3 2.841z" /></svg>Play</Link>
                    <button className={saved ? SAVED_BUTTON : IDLE_BUTTON} aria-label={saved ? "Remove from list" : "Add to list"} aria-pressed={saved} onClick={() => onToggleSaved(drama.slug)} type="button">
                      <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={copied ? SAVED_BUTTON : IDLE_BUTTON} aria-label={copied ? "Link copied" : "Share"} onClick={share} type="button">
{copied ? <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg> : <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="18" cy="5" r="3" />
                        <circle cx="6" cy="12" r="3" />
                        <circle cx="18" cy="19" r="3" />
                        <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                        <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                      </svg>}
                    </button>
                  </div>
                </div>
              </div>
              <div className={"mt-1.5 [&]:text-left [padding-left:0.125rem] [padding-right:0.125rem]"}>
                <h3 className={"\x74ext-white/\x390 \x74ext-xs \x73m:\x74ext-sm \x66ont-medium \x6ceading-tight \x6cine-clamp-2 h-[2.5em] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>
                  <Link className={"\x68over:\x74ext-white transition-colors"} to="/drama/$slug" params={{ slug: drama.slug }}>{drama.title}</Link>
                </h3>
                {drama.viewCount !== undefined ? <p className={"\x74ext-white/\x340 text-[10px] \x73m:\x74ext-xs mt-1 flex items-center gap-1"}><svg className="h-3 shrink-0 [width:0.75rem]" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path clipRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" fillRule="evenodd" /></svg>{formatCount(drama.viewCount)}</p> : drama.episodes !== undefined ? <p className={"\x74ext-white/\x340 text-[10px] \x73m:\x74ext-xs mt-1 flex items-center gap-1"}>{drama.episodes} episodes</p> : null}
              </div>
            </div>
          </div>
  );
}

function ShelfSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading dramas">
      <div className="mb-3 h-6 w-40 rounded bg-white/10" />
      <div className="flex gap-2 md:gap-3 [overflow:hidden]">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className={CARD_WIDTH}>
            <div className="animate-pulse rounded-lg bg-white/5 [aspect-ratio:3/4]" />
          </div>
        ))}
      </div>
    </section>
  );
}

function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}
