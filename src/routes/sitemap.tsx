import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/sitemap.css?raw";

export const Route = createFileRoute("/sitemap")({
  head: () => ({ meta: [{ title: "All Series \u0026 Genres — Site Index | Shortical" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{[data-site-import-svg-default-fit=\"contain\"]{object-fit:contain}}"}</style>
      <div className="text-center [width:100%]" id="root">
        <div className={"\x62g-[#\x30c0c26] \x66ont-poppins text-white [&]:text-left [min-height:100vh]"}>
          <ImportedHeader />
          <main className={"\x70x-4 \x6dd:\x70x-[\x34vw] \x70y-8 \x6dd:\x70y-12 [&]:max-w-[1640px] [margin-left:auto] [margin-right:auto]"}>
            <nav className="mb-6" aria-label="Breadcrumb">
              <ol className={"flex \x74ext-sm \x74ext-white/\x350 [&]:items-center [&]:flex-wrap [gap:0.5rem]"}>
                <li className={"flex [&]:items-center [gap:0.5rem]"}>
                  <a className={"\x68over:\x74ext-white [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/">Home</a>
                </li>
                <li className={"flex [&]:items-center [gap:0.5rem]"}>
                  <span aria-hidden="true">/</span>
                  <span className={"\x74ext-white/\x380"} aria-current="page">Site index</span>
                </li>
              </ol>
            </nav>
            <h1 className={"\x74ext-2xl \x66ont-bold \x73m:\x74ext-3xl \x6dd:\x74ext-4xl"}>Site index</h1>
            <p className={"mt-3 \x74ext-white/\x360 [max-width:42rem]"}>Every Shortical series and genre, in one place.</p>
            <ImportedSectionGenres />
            <ImportedSectionAllSeries194 />
          </main>
          <ImportedFooter />
        </div>
      </div>
    </>
  );
}

function ImportedHeader() {
  return (
    <header className={"\x73ticky \x62g-[#\x30a0a0a]/\x395 \x62ackdrop-blur-md [&]:sticky [top:0px] [z-index:40]"}>
      <div className={"flex h-14 gap-4 \x70x-4 \x6dd:\x68-16 \x6dd:\x67ap-10 \x6dd:\x70x-[\x34vw] [&]:items-center [&]:max-w-[1640px] [margin-left:auto] [margin-right:auto]"}>
        <a className={"flex [&]:items-center [flex-shrink:0] [gap:0.5rem] [text-decoration:inherit]"} href="/">
          <img className={"h-7 \x6dd:\x68-8"} alt="" height="32" src="/site-assets/f1150b36b175c0b7-ac098b9862896117b92119f9ca8cabee.png" width="32" data-site-import-svg-default-fit="contain" />
          <span className={"hidden \x74ext-lg \x66ont-bold text-white \x73m:\x62lock \x6dd:\x74ext-xl"}>Shortical</span>
        </a>
        <nav className={"[&]:flex-1 [min-width:0px]"} aria-label="Main navigation">
          <ul className={"\x2dmx-4 flex gap-5 \x70x-4 \x6cg:\x6dx-0 \x6cg:\x67ap-7 \x6cg:\x70x-0 [&]:items-center [overflow-x:auto] [&]:[scrollbar-width:none]"}>
            <li className="[flex-shrink:0]">
              <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-white [&]:whitespace-nowrap [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/">Home</a>
            </li>
            <li className="[flex-shrink:0]">
              <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-white [&]:whitespace-nowrap [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/browse">Browse</a>
            </li>
            <li className="[flex-shrink:0]">
              <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-white [&]:whitespace-nowrap [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genres">Genres</a>
            </li>
            <li className="[flex-shrink:0]">
              <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-white [&]:whitespace-nowrap [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/license-your-face">License Your Face</a>
            </li>
            <li className="[flex-shrink:0]">
              <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-white [&]:whitespace-nowrap [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/publishing">Publish with us</a>
            </li>
            <li className="[flex-shrink:0]">
              <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-white [&]:whitespace-nowrap [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/jobs">Jobs</a>
            </li>
            <li className="[flex-shrink:0]">
              <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-white [&]:whitespace-nowrap [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/newsroom">Newsroom</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

function ImportedSectionGenres() {
  return (
    <section className="mt-10" aria-labelledby="sitemap-genres">
      <h2 className={"mb-3 \x74ext-xl \x66ont-semibold"} id="sitemap-genres">Genres</h2>
      <ul className={"grid grid-cols-2 \x73m:\x67rid-cols-3 \x6cg:\x67rid-cols-4 [column-gap:1.5rem] [row-gap:0.25rem]"}>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/against-all-odds">Against All Odds <span className={"\x74ext-white/\x330"}>(30)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/betrayal">Betrayal <span className={"\x74ext-white/\x330"}>(2)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/billionaire">Billionaire <span className={"\x74ext-white/\x330"}>(47)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/ceo">CEO <span className={"\x74ext-white/\x330"}>(6)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/contract-marriage">Contract Marriage <span className={"\x74ext-white/\x330"}>(25)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/dark-romance">Dark Romance <span className={"\x74ext-white/\x330"}>(2)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/double-lives-and-dark-secrets">Double Lives and Dark Secrets <span className={"\x74ext-white/\x330"}>(12)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/enemies-to-lovers">Enemies to Lovers <span className={"\x74ext-white/\x330"}>(9)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/fake-marriages">Fake Marriages <span className={"\x74ext-white/\x330"}>(7)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/fantasy">Fantasy <span className={"\x74ext-white/\x330"}>(6)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/female-lead">Female lead <span className={"\x74ext-white/\x330"}>(12)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/forbidden-romance">Forbidden Romance <span className={"\x74ext-white/\x330"}>(39)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/hidden-identity">Hidden Identity <span className={"\x74ext-white/\x330"}>(43)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/lost-and-found">Lost and Found <span className={"\x74ext-white/\x330"}>(1)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/mafia">Mafia <span className={"\x74ext-white/\x330"}>(4)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/paranormal">Paranormal <span className={"\x74ext-white/\x330"}>(6)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/revenge">Revenge <span className={"\x74ext-white/\x330"}>(33)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/romance">Romance <span className={"\x74ext-white/\x330"}>(83)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/rom-com">Rom-Com <span className={"\x74ext-white/\x330"}>(10)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/second-chance">Second Chance <span className={"\x74ext-white/\x330"}>(15)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/secret-baby">Secret Baby <span className={"\x74ext-white/\x330"}>(1)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/strong-heroine">Strong Heroine <span className={"\x74ext-white/\x330"}>(10)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/sweet-romance">Sweet Romance <span className={"\x74ext-white/\x330"}>(1)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/tearjerker">Tearjerker <span className={"\x74ext-white/\x330"}>(3)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/toxic-relationship">Toxic Relationship <span className={"\x74ext-white/\x330"}>(2)</span></a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/werewolf-shifter-romance">Werewolf / shifter romance <span className={"\x74ext-white/\x330"}>(9)</span></a>
        </li>
      </ul>
    </section>
  );
}

function ImportedSectionAllSeries194() {
  return (
    <section className="mt-10" aria-labelledby="sitemap-series">
      <h2 className={"mb-3 \x74ext-xl \x66ont-semibold"} id="sitemap-series">All series (194)</h2>
      <ul className={"grid grid-cols-1 \x73m:\x67rid-cols-2 \x6cg:\x67rid-cols-3 [column-gap:1.5rem] [row-gap:0.25rem]"}>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/a-billionaires-double-life-35">A Billionaire's Double Life</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/a-taste-of-you-265">A Taste of You</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/abstinent-ceos-pregnant-sweetheart-27">Abstinent CEO's Pregnant Sweetheart</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/academy-of-lies-125">Academy of Lies</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/accidentally-married-my-boss-221">Accidentally Married My Boss</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/after-divorce-i-become-hybrid-alphas-luna-65">After Divorce I Become Hybrid Alpha's Luna</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/after-divorce-three-aces-beg-to-marry-me-59">After Divorce Three Aces Beg To Marry Me</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/after-i-sold-my-special-service-to-a-billionaire-6">After I Sold My Special Service to a Billionaire</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/after-love-231">After Love</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/against-all-odds-175">Against All Odds</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/all-you-need-is-love-126">All You Need Is Love</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/alpha-of-shadows-the-queen-returns-133">Alpha of Shadows: The Queen Returns</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/be-my-heart-be-your-eye-98">Be My Heart Be Your Eye</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/beach-volleyball-virgin-99">Beach Volleyball Virgin</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/becoming-my-masters-muse-239">Becoming My Master’s Muse</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/billionaire-playboys-replacement-bride-10">Billionaire Playboy‘s Replacement Bride</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/bitten-by-the-wrong-brother-350">Bitten by the Wrong Brother</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/bittersweet-symphony-180">Bittersweet Symphony</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/blind-vows-199">Blind Vows</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/blood-lines-380">Blood Lines</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/body-double-313">Body Double</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/bound-by-blood-252">Bound By Blood</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/bound-by-fire-163">Bound by Fire</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/bound-by-my-author-209">Bound By My Author</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/bound-by-the-alphas-chain-210">Bound by the Alpha’s Chain</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/bound-by-the-billionaire-141">Bound by the Billionaire</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/boyband-rules-they-all-want-her-284">Boyband Rules: They All Want Her</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/breaking-news-119">Breaking News</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/breaking-the-bro-code-194">Breaking the Bro Code</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/broken-body-no-forgiveness-115">Broken Body, No Forgiveness</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/burning-love-in-the-ashes-of-la-74">Burning Love In The Ashes of LA</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/but-daddy-i-love-him-63">But Daddy I Love Him</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/carrying-my-bosss-baby-122">Carrying My Boss’s Baby</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/ceo-and-the-country-girl-136">CEO &amp; the Country Girl</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/claimed-by-the-mafia-king-185">Claimed by the Mafia King</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/crossing-the-line-with-my-neighbor-112">Crossing The Line With My Neighbor</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/crown-of-scars-250">Crown of Scars</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/dash-of-fire-164">Dash of Fire</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/do-not-disturb-229">Do Not Disturb</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/dont-mess-with-the-billionaire-mother-129">Don’t Mess with the Billionaire Mother</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/dracula-a-vampires-bride-257">Dracula - A Vampire’s Bride</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/dress-code-253">Dress Code</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/enemies-with-benefits-the-ceos-matchmaker-strikes-79">Enemies with Benefits: The CEOs Matchmaker Strikes</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/fall-into-sweet-trap-12">Fall Into Sweet Trap</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/falling-for-a-superstar-137">Falling for a Superstar</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/falling-for-a-superstar-2-138">Falling for a Superstar 2</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/falling-for-my-forbidden-guardian-75">Falling for My Forbidden Guardian</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/falling-for-my-mafia-stepbrother-312">Falling for My Mafia Stepbrother</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/fated-to-the-empires-king-238">Fated To The Empire’s King</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/fly-me-away-my-captain-husband-117">Fly Me Away My Captain Husband</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/forbidden-bonds-with-my-brothers-71">Forbidden Bonds with My Brothers</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/forbidden-fragrance-81">Forbidden Fragrance</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/forever-yours-186">Forever Yours</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/forgive-me-father-118">Forgive Me Father</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/foul-play-with-my-brothers-best-friend-152">Foul Play With My Brother's Best Friend</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/freeze-my-wanted-lover-23">Freeze! My Wanted Lover</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/from-contract-lover-to-the-billionaires-bride-120">From Contract Lover to the Billionaires Bride</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/from-trailer-park-to-mansion-182">From Trailer Park to Mansion</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/game-changer-270">Game Changer</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/get-off-my-private-jet-326">Get Off My Private Jet</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/gladiators-of-love-256">Gladiators Of Love</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/got-pregnant-by-billionaire-brothers-7">Got Pregnant by Billionaire Brothers</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/hands-off-ex-husband-78">Hands off, Ex-Husband!</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/haute-couture-empire-243">Haute Couture Empire</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/he-saved-his-secret-baby-289">He Saved His Secret Baby</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/her-naked-muse-227">Her Naked Muse</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/his-bride-by-bet-162">His Bride by Bet</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/his-brother-my-lover-77">His Brother, My Lover!</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/his-forbidden-muse-203">His Forbidden Muse</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/his-wife-is-back-and-she-is-stunning-170">His Wife Is Back And She Is Stunning</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/hold-me-tight-mr-firefighter-76">Hold Me Tight, Mr. Firefighter</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/how-to-be-a-billionaires-wife-33">How To Be a Billionaire's Wife</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/how-to-fake-date-your-enemy-198">How to Fake Date Your Enemy</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/how-to-tame-a-gangster-134">How to Tame a Gangster</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/i-conned-a-billionaire-to-be-my-husband-66">I Conned a Billionaire to be My Husband</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/in-love-with-my-exs-uncle-61">In Love With My Ex's Uncle</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/inevitable-181">Inevitable</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/invisible-no-more-358">Invisible No More</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/keys-to-my-heart-25">Keys to My Heart</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/knocked-up-by-the-king-of-wall-street-333">Knocked Up by the King of Wall Street</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/laid-off-while-pregnant-100">Laid Off While Pregnant</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/lost-and-found-121">Lost &amp; Found</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/love-and-open-marriage-96">Love &amp; Open Marriage</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/love-again-at-40-62">Love Again At 40</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/love-at-first-class-332">Love At First Class</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/love-beyond-the-wild-213">Love Beyond The Wild</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/love-in-the-air-124">Love in the Air</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/love-fire-and-dragons-2274">Love, Fire and Dragons</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/love-lies-and-frank-222">Love, Lies &amp; Frank</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/married-by-contract-142">Married by Contract</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/marry-the-chairman-178">Marry the Chairman</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/marrying-a-prisoner-127">Marrying a Prisoner</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/miss-secretary-dont-do-this-to-me-20">Miss Secretary, Don't Do This to Me</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/mistaken-surrogate-for-the-b-ball-bad-boy-68">Mistaken Surrogate For The B-ball Bad Boy</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/mr-santa-i-want-you-113">Mr. Santa, I Want You!</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/mr-vampire-wants-me-everyday-60">Mr. Vampire Wants Me EveryDay</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-bestie-is-the-superstar-queen-174">My Bestie Is The Superstar Queen</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-billionaire-country-star-282">My Billionaire Country Star</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-billionaire-husbands-secret-life-34">My Billionaire Husband's Secret Life</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-boyfriends-dad-is-my-fated-mate-321">My Boyfriend's Dad Is My Fated Mate</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-broke-husband-owns-vegas-327">My Broke Husband Owns Vegas</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-call-boy-billionaire-daddy-72">My Call Boy Billionaire Daddy</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-cold-hearted-mafia-king-69">My Cold-Hearted Mafia King</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-commander-thinks-im-a-boy-206">My Commander Thinks I’m A Boy</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-fair-texan-262">My Fair Texan</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-fake-mate-is-the-alpha-i-hate-216">My Fake Mate Is the Alpha I Hate</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-husbands-royal-secret-140">My Husband’s Royal Secret</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-lost-daughter-chose-my-alpha-292">My Lost Daughter Chose My Alpha</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-olympus-lover-260">My Olympus Lover</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-poor-husband-is-the-future-king-314">My Poor Husband Is The Future King</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-secret-lover-is-my-besties-son-123">My Secret Lover Is My Bestie’s Son</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-sugar-baby-turns-out-to-be-nycs-richest-man-8">My Sugar Baby Turns Out To Be NYC's Richest Man</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/my-xxl-makeover-132">My XXL Makeover</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/never-betray-a-mafia-heiress-230">Never Betray A Mafia Heiress</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/no-brakes-with-my-brothers-best-friend-268">No Brakes With My Brother's Best Friend</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/no-escape-from-his-vows-183">No Escape From His Vows</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/objection-the-legal-queen-in-charge-now-73">Objection! The Legal Queen in Charge Now</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/obsessed-in-paradise-219">Obsessed in Paradise</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/off-limits-177">Off Limits</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/offside-wedding-with-my-one-night-stand-64">Offside Wedding With My One Night Stand</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/oh-no-i-fell-for-my-sons-best-friend-277">OH NO! I Fell For My Son's Best Friend</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/once-upon-a-divorce-the-double-life-of-lady-diana-11">Once Upon a Divorce The Double Life of Lady Diana</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/one-week-until-my-heart-forgets-130">One Week Until My Heart Forgets</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/out-of-sight-374">Out Of Sight</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/outrider-220">Outrider</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/owned-by-the-wolf-184">Owned by the Wolf</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/papa-dont-destroy-my-home-205">Papa, Don't Destroy My Home</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/pearl-of-the-deep-poseidons-chains-235">Pearl of the Deep: Poseidon's Chains</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/penalty-box-354">Penalty Box</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/plus-one-264">Plus One</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/pulse-of-love-24">Pulse of Love</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/queen-of-the-deck-391">Queen of the Deck</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/rejected-by-the-gods-now-they-regret-215">Rejected By The Gods Now They Regret</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/rejected-omega-awakened-queen-263">Rejected Omega, Awakened Queen</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/rodeo-girl-244">Rodeo Girl</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/room-service-193">Room Service</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/secret-queen-234">Secret Queen</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/secretly-yours-294">Secretly Yours</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/snowbound-with-the-patriarch-248">Snowbound with the Patriarch</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/spartan-bloodline-245">Spartan Bloodline</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/spoiled-by-my-billionaire-sugar-daddy-19">Spoiled By My Billionaire Sugar Daddy</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/step-aside-the-chairman-is-here-131">Step Aside, The Chairman is Here</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/step-lovers-204">Step-Lovers</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/sweet-lies-blood-ties-310">Sweet Lies, Blood Ties</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/swipe-to-forever-224">Swipe to Forever</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/taming-the-four-spirits-233">Taming The Four Spirits</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/tempted-by-my-exs-professor-daddy-101">Tempted By My Ex's Professor Daddy</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-alpha-kings-hidden-daughter-343">The Alpha King's Hidden Daughter</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-alpha-prince-is-my-wolf-baby-daddy-290">The Alpha Prince Is My Wolf Baby Daddy</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-alphas-unwilling-bride-381">The Alpha’s Unwilling Bride</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-billionaire-heiress-ex-ectomy-67">The Billionaire Heiress Ex-ectomy</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-bodyguard-he-underestimated-353">The Bodyguard He Underestimated</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-cattle-kings-hired-wife-324">The Cattle King's Hired Wife</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-champ-is-back-197">The Champ Is Back</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-christmas-nanny-miracle-275">The Christmas Nanny Miracle</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-cleaner-with-a-billion-dollar-secret-26">The Cleaner With a Billion Dollar Secret</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-crowns-surrogate-296">The Crown's Surrogate</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-cruise-empires-final-boss-214">The Cruise Empire's Final Boss</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-dark-king-i-was-bound-to-347">The Dark King I Was Bound To</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-diamond-he-threw-away-311">The Diamond He Threw Away</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-five-star-final-boss-237">The Five-Star Final Boss</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-girl-they-left-behind-128">The Girl They Left Behind</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-girl-who-saw-fairies-338">The Girl Who Saw Fairies</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-hidden-dragon-236">The Hidden Dragon</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-hospitals-forgotten-founder-342">The Hospital's Forgotten Founder</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-mafia-boss-who-fell-for-me-341">The Mafia Boss Who Fell for Me</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-mafia-queens-secret-brother-309">The Mafia Queen's Secret Brother</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-maid-and-the-ice-prince-2120">The Maid And The Ice Prince</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-maid-did-it-143">The Maid Did It</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-mvps-girlfriend-stunning-return-135">The MVP's Girlfriend Stunning Return</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-office-pushover-is-the-real-heiress-15">The Office Pushover Is the Real Heiress</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-officer-fell-for-me-70">The Officer Fell For Me</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-oscar-winner-is-my-ex-16">The Oscar Winner Is My Ex</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-price-of-my-love-32">The Price of My Love</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-return-of-jupiters-lost-heir-226">The Return Of Jupiter’s Lost Heir</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-reunion-of-genius-baby-18">The Reunion of Genius Baby</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-runaway-bride-and-the-dragon-rider-336">The Runaway Bride and the Dragon Rider</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-seventh-bride-267">The Seventh Bride</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-sheriffs-regret-200">The Sheriff's Regret</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-shoguns-secret-weapon-232">The Shogun's Secret Weapon</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-stable-girl-and-the-billionaire-139">The Stable Girl and the Billionaire</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-titanic-i-chose-a-beggar-over-a-billionaire-271">THE TITANIC - I Chose a Beggar Over a Billionaire</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-way-back-into-love-116">The Way Back into Love</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/the-wife-he-forgot-to-want-202">The Wife He Forgot to Want</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/triple-life-with-my-billionaire-crush-9">Triple Life with My Billionaire Crush</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/ugly-cinderella-and-her-hobo-billionaire-114">Ugly Cinderella and Her Hobo Billionaire</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/under-the-sunlight-17">Under The Sunlight</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/undress-a-billionaire-102">Undress a Billionaire</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/uptown-girl-and-the-billionaire-cowboy-173">Uptown Girl &amp; The Billionaire Cowboy</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/viking-vengeance-212">Viking Vengeance</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/wake-up-dad-wedding-time-13">Wake Up Dad! Wedding Time</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/why-rich-woman-kills-22">Why Rich Woman Kills</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/worlds-no-1-is-my-baby-daddy-322">World's No. 1 Is My Baby Daddy</a>
        </li>
        <li>
          <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-[#\x6670367] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/drama/yes-mr-ceo-we-have-a-baby-14">Yes Mr. CEO, We Have A Baby!</a>
        </li>
      </ul>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className={"\x62g-[#\x30b0b0f] \x62order-t \x62order-white/\x35 \x66ont-poppins [&]:text-left"}>
      <div className={"\x70x-5 \x6dd:\x70x-[\x34vw] [&]:max-w-[1640px] [margin-left:auto] [margin-right:auto] [padding-bottom:2.5rem] [padding-top:3.5rem]"}>
        <div className={"flex flex-col \x6dd:\x66lex-row gap-8 mb-10 \x62order-b \x62order-white/\x35 [padding-bottom:2.5rem] [@media(min-width:768px)]:items-end [@media(min-width:768px)]:justify-between"}>
          <div>
            <div className={"flex [&]:items-center [gap:0.625rem]"}>
              <img className="h-8" alt="" src="/site-assets/f1150b36b175c0b7-ac098b9862896117b92119f9ca8cabee.png" data-site-import-svg-default-fit="contain" />
              <span className={"text-white \x66ont-bold \x74ext-xl [letter-spacing:-0.025em]"}>Shortical</span>
            </div>
            <p className={"mt-3 \x74ext-white/\x350 \x74ext-sm \x6ceading-relaxed [max-width:80%]"}>Shortical is your go-to streaming app for premium short dramas, made to watch anytime, anywhere.</p>
          </div>
          <div className={"flex [&]:items-center [gap:0.5rem]"}>
            <a className={"h-10 flex rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 [&]:items-center [&]:justify-center no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:2.5rem]"} aria-label="Facebook" href="https://facebook.com/shortical" rel="noopener noreferrer" target="_blank">
              <svg className={"h-[18px] [&]:w-[18px]"} aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a className={"h-10 flex rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 [&]:items-center [&]:justify-center no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:2.5rem]"} aria-label="Instagram" href="https://instagram.com/shortical" rel="noopener noreferrer" target="_blank">
              <svg className={"h-[18px] [&]:w-[18px]"} aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a className={"h-10 flex rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 [&]:items-center [&]:justify-center no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:2.5rem]"} aria-label="YouTube" href="https://www.youtube.com/@Shorticalapp" rel="noopener noreferrer" target="_blank">
              <svg className={"h-[18px] [&]:w-[18px]"} aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a className={"h-10 flex rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 [&]:items-center [&]:justify-center no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:2.5rem]"} aria-label="TikTok" href="https://www.tiktok.com/@shorticalapp" rel="noopener noreferrer" target="_blank">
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
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/browse">All series</a>
              </li>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genres">Browse by genre</a>
              </li>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="#">Site index</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className={"text-white \x66ont-semibold \x74ext-xs mb-5 [&]:uppercase [letter-spacing:0.2em]"}>About</h3>
            <ul className={"\x73pace-y-3"}>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/newsroom">Newsroom</a>
              </li>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/terms-of-service">Terms of Service</a>
              </li>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/privacy-policy">Privacy Policy</a>
              </li>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/subscription-policy">Subscription Policy</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className={"text-white \x66ont-semibold \x74ext-xs mb-5 [&]:uppercase [letter-spacing:0.2em]"}>Support</h3>
            <ul className={"\x73pace-y-3"}>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="mailto:support@shortical.com">Contact Us</a>
              </li>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/leave-review">Leave a Review</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className={"text-white \x66ont-semibold \x74ext-xs mb-5 [&]:uppercase [letter-spacing:0.2em]"}>Opportunities</h3>
            <ul className={"\x73pace-y-3"}>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/publishing">Publish with us ($100m)</a>
              </li>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/license-your-face">License Your Face</a>
              </li>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/jobs">Jobs</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className={"text-white \x66ont-semibold \x74ext-xs mb-5 [&]:uppercase [letter-spacing:0.2em]"}>Get the App</h3>
            <div className={"flex [&]:items-start [gap:0.75rem]"}>
              <div className={"hidden \x6dd:\x66lex h-[84px] rounded-lg \x62g-white [&]:items-center [&]:justify-center [&]:w-[84px] [flex-shrink:0] [padding:0.375rem]"}>
                <img className={"h-full [&]:object-contain [width:100%]"} alt="Scan to download" src="/site-assets/8a8fb7bc895ff33b.png" />
              </div>
              <div className="flex flex-col [gap:0.5rem] [min-width:0px]">
                <a className={"flex rounded-md \x62g-white/[\x30.\x306] \x68over:\x62g-white/\x310 \x62order \x62order-white/\x310 [&]:items-center no-underline! [gap:0.5rem] [padding-bottom:0.375rem] [padding-left:0.625rem] [padding-right:0.625rem] [padding-top:0.375rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="https://apps.apple.com/us/app/shortical-stream-dramas-tv/id6745260515" rel="noopener noreferrer" target="_blank">
                  <svg className="h-4 text-white [width:1rem]" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                  </svg>
                  <div className={"\x6ceading-tight"}>
                    <div className={"text-[9px] \x74ext-white/\x350"}>Download on</div>
                    <div className={"\x74ext-xs text-white \x66ont-semibold"}>App Store</div>
                  </div>
                </a>
                <a className={"flex rounded-md \x62g-white/[\x30.\x306] \x68over:\x62g-white/\x310 \x62order \x62order-white/\x310 [&]:items-center no-underline! [gap:0.5rem] [padding-bottom:0.375rem] [padding-left:0.625rem] [padding-right:0.625rem] [padding-top:0.375rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href={"https://play.google.com/store/apps/details?id=shortical.com&hl=en"} rel="noopener noreferrer" target="_blank">
                  <svg className="h-4 [width:1rem]" aria-hidden="true" viewBox="0 0 24 24">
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
        <div className={"\x70x-5 \x6dd:\x70x-[\x34vw] flex flex-col \x6dd:\x66lex-row [&]:items-center [&]:justify-between [&]:max-w-[1640px] [gap:0.5rem] [margin-left:auto] [margin-right:auto] [padding-bottom:1.25rem] [padding-top:1.25rem]"}>
          <p className={"\x74ext-white/\x335 \x74ext-xs"}>© 2026 Shortical™. All Rights Reserved.</p>
          <div className={"flex gap-5 [&]:items-center"}>
            <a className={"\x74ext-white/\x335 \x74ext-xs \x68over:\x74ext-white/\x370 no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/privacy-policy">Privacy</a>
            <a className={"\x74ext-white/\x335 \x74ext-xs \x68over:\x74ext-white/\x370 no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/terms-of-service">Terms</a>
            <a className={"\x74ext-white/\x335 \x74ext-xs \x68over:\x74ext-white/\x370 no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="mailto:support@shortical.com">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
