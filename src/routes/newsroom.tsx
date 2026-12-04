import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/newsroom.css?raw";
import { useImportedSiteControls } from "../hooks/use-imported-site-controls";

export const Route = createFileRoute("/newsroom")({
  head: () => ({ meta: [{ title: "Shortical — Watch Free Vertical Short Dramas Online" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "data-site-import-popup-incomplete": "document-menu-ownership" } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  useImportedSiteControls();
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{[data-site-import-svg-default-fit=\"contain\"]{object-fit:contain}}"}</style>
      <div className={"[&]:text-center [width:100%]"} id="root">
        <div className={"\x62g-[#\x30a0a0a] \x66ont-poppins [&]:text-left [min-height:100vh]"}>
          <ImportedHeader />
          <section className={"pt-28 \x6dd:\x70t-32 \x62order-b \x62order-white/\x35 [padding-bottom:3.5rem]"}>
            <div className={"\x6dx-auto \x70x-5 \x6dd:\x70x-8 [&]:max-w-[900px]"}>
              <div className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.2em]"}>Press</div>
              <h1 className={"mt-3 text-white \x66ont-bold \x74ext-4xl \x6dd:\x74ext-5xl \x6ceading-tight [letter-spacing:-0.025em]"}>Newsroom.</h1>
              <p className={"mt-5 \x74ext-white/\x355 \x74ext-base \x6dd:\x74ext-lg \x6ceading-relaxed [max-width:42rem]"}>Shortical in the news — coverage, partnerships, and announcements from press around the world.</p>
            </div>
          </section>
          <main className={"\x70y-14 \x6dd:\x70y-20"}>
            <div className={"\x6dx-auto \x70x-5 \x6dd:\x70x-8 [&]:max-w-[900px]"}>
              <div className={"\x74ext-white/\x375 text-[15px] \x6dd:\x74ext-base \x6ceading-[\x31.\x38] \x73pace-y-5 [&\x5fh2]:\x74ext-white [&\x5fh2]:\x74ext-xl [&\x5fh2]:\x6dd:\x74ext-2xl [&\x5fh2]:\x66ont-semibold [&\x5fh2]:\x6dt-10 [&\x5fh2]:\x6db-3 [&\x5fh3]:\x74ext-white [&\x5fh3]:\x74ext-lg [&\x5fh3]:\x66ont-semibold [&\x5fh3]:\x6dt-6 [&\x5fh3]:\x6db-2 [&\x5fp]:\x74ext-white/\x370 [&\x5fa]:\x74ext-[#\x6670367] [&\x5fa]:\x6eo-underline \x68over:[&\x5fa]:\x75nderline [&\x5ful]:\x6cist-disc [&\x5ful]:\x70l-5 [&\x5ful]:\x73pace-y-1.\x35 [&\x5ful]:\x74ext-white/\x370 [&\x5fol]:\x6cist-decimal [&\x5fol]:\x70l-5 [&\x5fol]:\x73pace-y-1.\x35 [&\x5fol]:\x74ext-white/\x370 [&\x5fstrong]:\x74ext-white"}>
                <ImportedSectionAsSeenIn />
                <a className={"group block rounded-2xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [overflow:hidden]"} href="https://www.businessinsider.com/ai-series-help-shortical-raise-100m-funding-from-pvx-partners-2026-7" rel="noopener noreferrer" target="_blank">
                  <div className={"[&]:aspect-[2/1] [overflow:hidden]"}>
                    <img className={"h-full \x67roup-hover:\x73cale-[\x31.\x302] [&]:object-cover [transition-duration:0.5s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="AI Series Help Shortical Nab $100M Funding From PvX Partners" loading="eager" src="/site-assets/1422651028518f28.jpg" />
                  </div>
                  <div className={"p-6 \x6dd:\x70-8"}>
                    <div className={"flex items-center [&]:flex-wrap [gap:0.75rem]"}>
                      <span className={"rounded-full \x62g-[#\x6670367]/\x310 \x62order \x62order-[#\x6670367]/\x325 \x74ext-[#\x6670367] text-[10px] \x66ont-semibold [&]:uppercase [letter-spacing:0.15em] [padding-bottom:0.25rem] [padding-left:0.625rem] [padding-right:0.625rem] [padding-top:0.25rem]"}>Featured</span>
                      <span className={"\x74ext-white/\x360 \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>Business Insider</span>
                      <span className={"\x74ext-white/\x335 \x74ext-xs"}>Jul 1, 2026</span>
                    </div>
                    <h2 className={"mt-4 text-white \x66ont-bold \x74ext-xl \x6dd:\x74ext-2xl \x6ceading-snug [letter-spacing:-0.025em]"}>AI Series Help Shortical Nab $100M Funding From PvX Partners</h2>
                    <p className={"mt-3 \x74ext-white/\x350 \x74ext-sm \x6ceading-relaxed"}>Israel-based app Shortical secured $100 million from PvX Partners to expand its AI-generated micro-dramas, underscoring surging investor interest in the short-form category.</p>
                    <span className={"mt-5 inline-flex items-center \x74ext-[#\x6670367] \x74ext-sm \x66ont-semibold [gap:0.375rem]"}>Read at Business Insider<svg className={"w-4 h-4 \x67roup-hover:\x74ranslate-x-0.\x35 \x67roup-hover:\x2dtranslate-y-0.\x35 [transition-duration:0.15s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg></span>
                  </div>
                </a>
                <h2 className="[letter-spacing:-0.025em]">In the news</h2>
                <div className={"\x73pace-y-3 [padding-top:0.5rem]"} role="list">
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://techcrunch.com/2026/11/21/is-selling-an-ai-version-of-your-face-to-this-microdrama-startup-the-future-of-hollywood/" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <img className={"h-full [&]:object-cover [width:100%]"} alt="Is Selling an AI Version of Your Face to This Microdrama Startup the Future of Hollywood?" loading="lazy" src="/site-assets/39ff2e92bd8f0f34.jpg" />
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>TechCrunch</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>Nov 21, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>Is Selling an AI Version of Your Face to This Microdrama Startup the Future of Hollywood?</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>TechCrunch looks at Shortical's move into AI-generated microdramas and its new 'License Your Face' program. Its latest series, 'Inevitable,' which premiered in Los Angeles, stars Israeli actor Aki Avni as a digital avatar of himself, the first time Shortical has used a real person's likeness. CEO Guy Shimoni says AI lets smaller teams make movie-scale productions, from kingdoms and dragons to superheroes and werewolves.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://gamesbeat.com/shorticals-ai-based-short-films-could-become-a-100m-business-in-less-than-a-year-exclusive-interview/" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <img className={"h-full [&]:object-cover [width:100%]"} alt="Shortical's AI-Based Short Films Could Become a $100M Business in Less Than a Year" loading="lazy" src="/site-assets/2b43deb3f809f011.jpg" />
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>GamesBeat</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>Oct 21, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>Shortical's AI-Based Short Films Could Become a $100M Business in Less Than a Year</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>In an exclusive interview, Shortical CEO Guy Shimoni tells GamesBeat how the Tel Aviv company moved from live action to AI production and runs like a gaming tech company, with data-driven decisions and A/B testing. GamesBeat reports Shortical could close in on $100 million in annual revenue, about 80% of it from subscriptions, and plans to produce 20 hours of AI shows and five hours of human-acted content each month.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://www.thewrap.com/media-platforms/tv/microdramas-ai-david-oyelowo-nate-parker-interview-mansa-atwist/" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <img className={"h-full [&]:object-cover [width:100%]"} alt="Microdrama Platform Founders Say Hollywood Has Come Knocking as Traditional Pipelines Shrink" loading="lazy" src="/site-assets/8fb4911b13c5bd2b.jpg" />
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>TheWrap</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>Oct 2, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>Microdrama Platform Founders Say Hollywood Has Come Knocking as Traditional Pipelines Shrink</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>At TheGrill 2026, Shortical CEO Guy Shimoni joined Mansa co-founders David Oyelowo and Nate Parker and aTwist's Jana Winograde to talk about Hollywood's rush into microdramas. Shimoni credits AI filmmaking tools for the scale putting Shortical on track for $100 million in revenue by year-end, with its feature-length AI film 'Inevitable' slated for an October release.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://www.hollywoodreporter.com/business/business-news/ai-hollywood-microdramas-1236694483/" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <img className={"h-full [&]:object-cover [width:100%]"} alt="AI Is Deflating Hollywood's Microdramas Scene" loading="lazy" src="/site-assets/0235279252b5dcfe.jpg" />
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>The Hollywood Reporter</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>Sep 10, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>AI Is Deflating Hollywood's Microdramas Scene</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>The Hollywood Reporter examines how AI-generated verticals flooding the apps are cutting into the microdrama work that kept L.A. cast and crew afloat after the 2023 strikes. Shortical CEO Guy Shimoni says an AI show needs five people instead of 50, letting platforms make many more — and Shortical is recruiting.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://techcrunch.com/2026/08/29/hollywood-celebs-are-getting-into-microdrama-apps/" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <img className={"h-full [&]:object-cover [width:100%]"} alt="Hollywood Celebs Are Getting Into Microdrama Apps" loading="lazy" src="/site-assets/7c88301c6fd44790.jpg" />
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>TechCrunch</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>Aug 29, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>Hollywood Celebs Are Getting Into Microdrama Apps</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>TechCrunch surveys Hollywood's growing embrace of microdrama apps, spotlighting James Franco's 'Love, Lies &amp; Frank' on Shortical alongside ventures from Issa Rae, Taye Diggs, and Kim Kardashian, as U.S. revenue for the short-form format is projected to hit $1.5 billion in 2026.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://variety.com/2026/tv/news/james-franco-microdrama-love-lies-frank-shortical-1236832770/" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <img className={"h-full [&]:object-cover [width:100%]"} alt={"James Franco Stars in 'Love, Lies & Frank' Microdrama on Shortical"} loading="lazy" src="/site-assets/425e305c6656aebf.jpg" />
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>Variety</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>Aug 12, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>James Franco Stars in 'Love, Lies &amp; Frank' Microdrama on Shortical</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>James Franco headlines 'Love, Lies &amp; Frank,' streaming exclusively on Shortical and among the first series produced under SAG-AFTRA's Verticals Agreement. He plays an eccentric ad agency CEO opposite vertical stars Eric Guilmette and Neela Jolene, in a production made without AI-generated performances or digital replicas.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://variety.com/2026/tv/news/panjaya-shortical-ai-dubbing-microdrama-partnership-1236784943/" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <img className={"h-full [&]:object-cover [width:100%]"} alt="Panjaya.ai, Shortical Partner on AI Dubbing for Microdramas in Six Languages" loading="lazy" src="/site-assets/c9dbc78386a87f44.jpg" />
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>Variety</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>Jun 18, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>Panjaya.ai, Shortical Partner on AI Dubbing for Microdramas in Six Languages</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>Panjaya.ai and Shortical announced a partnership to localize short-form drama into Spanish, Portuguese, French, German, Japanese, and Russian with AI-powered dubbing, targeting over a billion viewers while preserving the emotional authenticity of each performance.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://www.thewrap.com/media-platforms/tv/shortical-ai-generated-microdrama-aki-avni-inevitable-ofir-lobel/" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <img className={"h-full [&]:object-cover [width:100%]"} alt="Shortical's Latest Microdrama Stars Israeli Actor Aki Avni as an AI Version of Himself" loading="lazy" src="/site-assets/0d5e5f78fa2ee62b.jpg" />
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>TheWrap</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>May 29, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>Shortical's Latest Microdrama Stars Israeli Actor Aki Avni as an AI Version of Himself</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>Shortical released 'Inevitable,' an AI-generated microdrama directed by Ofir Lobel, in which Aki Avni stars as an AI version of himself — a psychological thriller about an actor's likeness implicated in a murder he didn't commit.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://deadline.com/2026/05/rivr-media-vertical-series-dash-of-fire-1236916260/" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <img className={"h-full [&]:object-cover [width:100%]"} alt="Rivr Media Moves Into Vertical Series With 'Dash of Fire'" loading="lazy" src="/site-assets/691545aab066148b.jpg" />
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>Deadline</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>May 20, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>Rivr Media Moves Into Vertical Series With 'Dash of Fire'</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>The production company behind HGTV's 'Fixer to Fabulous' is launching a vertical series division with its first original show, a romantic drama about a disgraced Michelin-bound chef.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://www.prnewswire.com/news-releases/ai-stars-share-their-lives-on-social-media-for-shorticals-first-ai-micro-drama-bound-by-fire-302772420.html" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <div className={"h-full flex items-center justify-center \x62g-white/[\x30.\x304] \x62order \x62order-white/\x35 rounded-lg [padding:0.75rem] [width:100%]"}>
                          <img className={"max-h-6 \x73m:\x6dax-h-7 max-w-full \x62rightness-0 \x69nvert opacity-50 [&]:object-contain [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)]"} alt="PR Newswire" loading="lazy" src="/site-assets/93836d98bd3794fc.png" />
                        </div>
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>PR Newswire</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>May 14, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>AI Stars Share Their Lives on Social Media for Shortical's First AI Micro-Drama 'Bound by Fire'</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>Shortical launched 'Bound by Fire,' its first fully AI-generated micro-drama series, with AI characters extending their presence across social platforms through autonomous behind-the-scenes content.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://www.jpost.com/consumerism/article-895841" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <img className={"h-full [&]:object-cover [width:100%]"} alt="The New Format of Cellcom TV: Series of Two Minutes" loading="lazy" src="/site-assets/02b4d6ffc1afc4d3.jpg" />
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>The Jerusalem Post</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>May 13, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>The New Format of Cellcom TV: Series of Two Minutes</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>Cellcom TV launched a micro-drama category in collaboration with Shortical — short vertical series of roughly two minutes per episode, marking the format's first arrival in Israel.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://finance.yahoo.com/markets/crypto/articles/payouts-com-partners-shortical-launch-130000535.html" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <div className={"h-full flex items-center justify-center \x62g-white/[\x30.\x304] \x62order \x62order-white/\x35 rounded-lg [padding:0.75rem] [width:100%]"}>
                          <img className={"max-h-6 \x73m:\x6dax-h-7 max-w-full \x62rightness-0 \x69nvert opacity-50 [&]:object-contain [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)]"} alt="Yahoo Finance" loading="lazy" src="/site-assets/f1532e5ab3ad5cc6-043cb5e1d34109e0ab90a7501046a38c.png" />
                        </div>
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>Yahoo Finance</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>May 1, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>Payouts.com Partners with Shortical to Launch Creator Wallets</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>Payouts.com and Shortical introduce integrated wallet infrastructure that gives every creator a dedicated wallet with real-time earnings visibility, a personal IBAN, and multiple payout options.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://www.nasdaq.com/press-release/bingo-blitz-expands-beyond-gameplay-shortical-new-interactive-drama-collaboration" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <img className={"h-full [&]:object-cover [width:100%]"} alt="Bingo Blitz Expands Beyond Gameplay with Shortical in New Interactive Drama Collaboration" loading="lazy" src="/site-assets/bbe71d195581252b.jpg" />
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>Nasdaq</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>Apr 23, 2026</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>Bingo Blitz Expands Beyond Gameplay with Shortical in New Interactive Drama Collaboration</h3>
                        <p className={"mt-1 \x74ext-white/\x345 text-[13px] \x6ceading-relaxed \x6cine-clamp-2 hidden \x73m:\x62lock [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>Playtika's flagship title Bingo Blitz partners with Shortical on an original micro-drama series that weaves the game into a suspense-driven narrative — Playtika's first step into interactive short-form storytelling.</p>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                  <div role="listitem">
                    <a className={"group flex items-center gap-4 \x6dd:\x67ap-5 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] \x68over:\x62g-white/[\x30.\x304] \x68over:\x62order-white/\x315 transition-colors no-underline [padding:1rem]"} href="https://www.businessinsider.com/how-producer-makes-living-mini-dramas-reelshort-2025-10" rel="noopener noreferrer" target="_blank">
                      <div className={"w-[96px] \x73m:\x77-[\x3150px] rounded-lg shrink-0 [&]:aspect-[16/10] [overflow:hidden]"}>
                        <div className={"h-full flex items-center justify-center \x62g-white/[\x30.\x304] \x62order \x62order-white/\x35 rounded-lg [padding:0.75rem] [width:100%]"}>
                          <img className={"max-h-6 \x73m:\x6dax-h-7 max-w-full \x62rightness-0 \x69nvert opacity-50 [&]:object-contain [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)]"} alt="Business Insider" loading="lazy" src="/site-assets/e6bd92109744239e-d3d8a1ca6b20426be9fcc2e3b27fde1e.png" />
                        </div>
                      </div>
                      <div className={"[&]:flex-1 [min-width:0px]"}>
                        <div className={"flex items-center [&]:flex-wrap [gap:0.625rem]"}>
                          <span className={"\x74ext-[#\x6670367] \x74ext-xs \x66ont-semibold [&]:uppercase [letter-spacing:0.05em]"}>Business Insider</span>
                          <span className={"\x74ext-white/\x335 \x74ext-xs"}>Oct 2025</span>
                        </div>
                        <h3 className={"mt-1 text-white \x66ont-medium text-[15px] \x6dd:\x74ext-base \x6ceading-snug"}>How a Producer Makes a Living Making Mini-Dramas</h3>
                      </div>
                      <svg className={"w-4 h-4 \x74ext-white/\x325 \x67roup-hover:\x74ext-[#\x6670367] transition-colors shrink-0"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className={"mt-12 rounded-xl \x62order \x62order-white/\x310 \x62g-white/[\x30.\x302] p-6 flex flex-col \x73m:\x66lex-row gap-4 [@media(min-width:640px)]:items-center [@media(min-width:640px)]:justify-between"}>
                  <div>
                    <div className={"text-white \x66ont-semibold \x74ext-sm"}>Media inquiries</div>
                    <div className={"\x74ext-white/\x345 \x74ext-sm mt-0.5"}>For interviews, quotes, or press materials.</div>
                  </div>
                  <a className={"shrink-0 rounded-full \x62order \x62order-[#\x6670367]/\x330 \x62g-[#\x6670367]/\x310 \x74ext-[#\x6670367] \x68over:\x62g-[#\x6670367]/\x320 \x70x-5 \x74ext-sm \x66ont-semibold transition-colors no-underline [padding-bottom:0.5rem] [padding-top:0.5rem]"} href="mailto:press@shortical.com">press@shortical.com</a>
                </div>
              </div>
            </div>
          </main>
          <ImportedFooter />
          <div className={"[&]:fixed [inset:0px] [z-index:9998] pointer-events-none [transition:opacity_0.3s]"} style={{ backgroundColor: "rgba(0, 0, 0, 0.55)", opacity: "0" }} />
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
              <a className={"flex items-center justify-between rounded-xl \x70x-4 no-underline [gap:0.75rem] [padding-bottom:0.75rem] [padding-top:0.75rem]"} style={{ background: "linear-gradient(135deg, rgb(247, 3, 103) 0%, rgb(122, 15, 255) 100%)" }} href="https://w2a.shortical.com/o2gt" rel="noopener noreferrer" target="_blank">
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
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">Home</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">Browse</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">Genres</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">License Your Face</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">Publish with us</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-white/\x380 \x68over:\x74ext-white"} type="button">Jobs</button>
            <button className={"\x74ext-sm \x66ont-medium transition-colors whitespace-nowrap \x74ext-[#\x6670367]"} type="button">Newsroom</button>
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

function ImportedSectionAsSeenIn() {
  return (
    <section className="[padding-bottom:1rem]" aria-label="As seen in">
      <div className={"\x74ext-white/\x340 text-[11px] \x66ont-semibold [&]:text-center [&]:uppercase [letter-spacing:0.3em]"}>As seen in</div>
      <div className={"mt-7 [&]:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] [overflow:hidden]"}>
        <div className={"flex \x61nimate-[\x6eews-marquee_28s_linear_infinite] \x6dotion-reduce:\x61nimate-none [width:max-content]"}>
          <div className={"flex items-center gap-14 \x6dd:\x67ap-20 pr-14 \x6dd:\x70r-20"} aria-hidden="false">
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="TheWrap" loading="lazy" src="/site-assets/fc83be3cfbdfb761-e28a24b5e3ce78ffa665b3555147f674.png" />
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="Deadline" loading="lazy" src="/site-assets/49e6c021e349db84-c62e922750025859e1b6d4c8bfcdf10f.png" />
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="Business Insider" loading="lazy" src="/site-assets/e6bd92109744239e-d3d8a1ca6b20426be9fcc2e3b27fde1e.png" data-site-import-svg-default-fit="contain" />
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="Nasdaq" loading="lazy" src="/site-assets/5baf5c1e4a893ac9-81d5a4ba8d170295379938263c59e0f2.png" />
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="Yahoo Finance" loading="lazy" src="/site-assets/f1532e5ab3ad5cc6-043cb5e1d34109e0ab90a7501046a38c.png" />
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="IMDb" loading="lazy" src="/site-assets/9ee3f6cb83fea1c6-92737936af7d30355424588a6cc7959e.png" />
          </div>
          <div className={"flex items-center gap-14 \x6dd:\x67ap-20 pr-14 \x6dd:\x70r-20"} aria-hidden="true">
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="" loading="lazy" src="/site-assets/fc83be3cfbdfb761-e28a24b5e3ce78ffa665b3555147f674.png" />
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="" loading="lazy" src="/site-assets/49e6c021e349db84-c62e922750025859e1b6d4c8bfcdf10f.png" />
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="" loading="lazy" src="/site-assets/e6bd92109744239e-d3d8a1ca6b20426be9fcc2e3b27fde1e.png" data-site-import-svg-default-fit="contain" />
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="" loading="lazy" src="/site-assets/5baf5c1e4a893ac9-81d5a4ba8d170295379938263c59e0f2.png" />
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="" loading="lazy" src="/site-assets/f1532e5ab3ad5cc6-043cb5e1d34109e0ab90a7501046a38c.png" />
            <img className={"h-5 \x6dd:\x68-6 shrink-0 \x62rightness-0 \x69nvert opacity-60 [filter:var(--tw-blur)_var(--tw-brightness)_var(--tw-contrast)_var(--tw-grayscale)_var(--tw-hue-rotate)_var(--tw-invert)_var(--tw-saturate)_var(--tw-sepia)_var(--tw-drop-shadow)] [width:auto]"} alt="" loading="lazy" src="/site-assets/9ee3f6cb83fea1c6-92737936af7d30355424588a6cc7959e.png" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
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
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white transition-colors no-underline"} href="#">Newsroom</a>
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
