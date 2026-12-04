import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/browse.css?raw";

export const Route = createFileRoute("/browse")({
  head: () => ({ meta: [{ title: "All Short Dramas — Watch Free Online | Shortical" }] }),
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
                  <span className={"\x74ext-white/\x380"} aria-current="page">Browse</span>
                </li>
              </ol>
            </nav>
            <h1 className={"\x74ext-2xl \x66ont-bold \x73m:\x74ext-3xl \x6dd:\x74ext-4xl"}>All short dramas</h1>
            <p className={"mt-3 \x74ext-white/\x360 [max-width:42rem]"}>Every original Shortical series — cinematic stories told in minutes, built for the way people watch today.</p>
            <div className="mt-6">
              <ul className={"flex [&]:flex-wrap [gap:0.5rem]"}>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/against-all-odds">Against All Odds</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/betrayal">Betrayal</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/billionaire">Billionaire</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/ceo">CEO</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/contract-marriage">Contract Marriage</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/dark-romance">Dark Romance</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/double-lives-and-dark-secrets">Double Lives and Dark Secrets</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/enemies-to-lovers">Enemies to Lovers</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/fake-marriages">Fake Marriages</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/fantasy">Fantasy</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/female-lead">Female lead</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/forbidden-romance">Forbidden Romance</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/hidden-identity">Hidden Identity</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/lost-and-found">Lost and Found</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/mafia">Mafia</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/paranormal">Paranormal</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/revenge">Revenge</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/romance">Romance</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/rom-com">Rom-Com</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/second-chance">Second Chance</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/secret-baby">Secret Baby</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/strong-heroine">Strong Heroine</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/sweet-romance">Sweet Romance</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/tearjerker">Tearjerker</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/toxic-relationship">Toxic Relationship</a>
                </li>
                <li>
                  <a className={"inline-block rounded-full \x62order \x62order-white/\x315 \x74ext-xs \x74ext-white/\x370 \x68over:\x62order-[#\x6670367] \x68over:\x74ext-white [padding-bottom:0.25rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.25rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genre/werewolf-shifter-romance">Werewolf / shifter romance</a>
                </li>
              </ul>
            </div>
            <div className="mt-8">
              <div className={"grid grid-cols-2 gap-3 \x73m:\x67rid-cols-3 \x6dd:\x67rid-cols-4 \x6dd:\x67ap-4 \x6cg:\x67rid-cols-6"}>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/room-service-193">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Room Service poster" decoding="sync" height="800" loading="eager" src="/site-assets/8467b030148e4dbc.webp" width="600" fetchPriority="high" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Room Service</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>119.0M views · 164 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/foul-play-with-my-brothers-best-friend-152">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Foul Play With My Brother's Best Friend poster" decoding="sync" height="800" loading="eager" src="/site-assets/5515b86689b73fc2.webp" width="600" fetchPriority="high" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Foul Play With My Brother's Best Friend</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>35.3M views · 67 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/keys-to-my-heart-25">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Keys to My Heart poster" decoding="sync" height="800" loading="eager" src="/site-assets/b0805d6bca718c5b.webp" width="600" fetchPriority="high" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Keys to My Heart</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>32.8M views · 66 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/crossing-the-line-with-my-neighbor-112">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Crossing The Line With My Neighbor poster" decoding="sync" height="800" loading="eager" src="/site-assets/b4902879c0b30d2f.webp" width="600" fetchPriority="high" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Crossing The Line With My Neighbor</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>28.5M views · 61 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/owned-by-the-wolf-184">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Owned by the Wolf poster" decoding="sync" height="800" loading="eager" src="/site-assets/abaa3fbb12251234.webp" width="600" fetchPriority="high" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Owned by the Wolf</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>27.2M views · 150 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/breaking-news-119">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Breaking News poster" decoding="sync" height="800" loading="eager" src="/site-assets/f95c1c1f7f056483.webp" width="600" fetchPriority="high" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Breaking News</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>26.7M views · 68 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/no-escape-from-his-vows-183">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="No Escape From His Vows poster" decoding="async" height="800" loading="lazy" src="/site-assets/2a168936134f97aa.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>No Escape From His Vows</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>23.0M views · 63 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/bound-by-fire-163">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Bound by Fire poster" decoding="async" height="800" loading="lazy" src="/site-assets/aa62480bb6b2c4e6.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Bound by Fire</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>22.0M views · 142 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/the-cruise-empires-final-boss-214">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="The Cruise Empire's Final Boss poster" decoding="async" height="800" loading="lazy" src="/site-assets/1be16a7021f63aba.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>The Cruise Empire's Final Boss</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>17.0M views · 109 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/step-aside-the-chairman-is-here-131">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Step Aside, The Chairman is Here poster" decoding="async" height="800" loading="lazy" src="/site-assets/802ffb975641c381.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Step Aside, The Chairman is Here</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>16.9M views · 61 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/lost-and-found-121">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt={"Lost & Found poster"} decoding="async" height="800" loading="lazy" src="/site-assets/7108d200dd218195.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Lost &amp; Found</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>16.7M views · 56 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/his-wife-is-back-and-she-is-stunning-170">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="His Wife Is Back And She Is Stunning poster" decoding="async" height="800" loading="lazy" src="/site-assets/d5caab74bcb8bc3d.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>His Wife Is Back And She Is Stunning</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>15.6M views · 73 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/bittersweet-symphony-180">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Bittersweet Symphony poster" decoding="async" height="800" loading="lazy" src="/site-assets/99188227e09dc55e.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Bittersweet Symphony</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>14.9M views · 104 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/his-bride-by-bet-162">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="His Bride by Bet poster" decoding="async" height="800" loading="lazy" src="/site-assets/14f76ad8e4e447c2.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>His Bride by Bet</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>14.3M views · 73 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/pulse-of-love-24">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Pulse of Love poster" decoding="async" height="800" loading="lazy" src="/site-assets/de4afa72d010f757.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Pulse of Love</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>13.5M views · 71 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/off-limits-177">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Off Limits poster" decoding="async" height="800" loading="lazy" src="/site-assets/629905dfa592ccd0.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Off Limits</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>13.1M views · 50 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/love-and-open-marriage-96">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt={"Love & Open Marriage poster"} decoding="async" height="800" loading="lazy" src="/site-assets/e5842448276490db.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Love &amp; Open Marriage</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>12.3M views · 54 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/undress-a-billionaire-102">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Undress a Billionaire poster" decoding="async" height="800" loading="lazy" src="/site-assets/e762b0fab3254f46.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Undress a Billionaire</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>11.8M views · 53 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/forgive-me-father-118">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Forgive Me Father poster" decoding="async" height="800" loading="lazy" src="/site-assets/be3c38827d497ec3.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Forgive Me Father</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>10.9M views · 68 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/the-stable-girl-and-the-billionaire-139">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="The Stable Girl and the Billionaire poster" decoding="async" height="800" loading="lazy" src="/site-assets/98043444d69e3b73.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>The Stable Girl and the Billionaire</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>10.8M views · 64 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/from-contract-lover-to-the-billionaires-bride-120">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="From Contract Lover to the Billionaires Bride poster" decoding="async" height="800" loading="lazy" src="/site-assets/c4b1ed2e04a2a298.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>From Contract Lover to the Billionaires Bride</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>10.7M views · 76 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/from-trailer-park-to-mansion-182">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="From Trailer Park to Mansion poster" decoding="async" height="800" loading="lazy" src="/site-assets/381e145b62448b19.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>From Trailer Park to Mansion</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>9.2M views · 72 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/against-all-odds-175">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Against All Odds poster" decoding="async" height="800" loading="lazy" src="/site-assets/8c75a9fdc93b0240.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Against All Odds</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>8.9M views · 59 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/marrying-a-prisoner-127">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Marrying a Prisoner poster" decoding="async" height="800" loading="lazy" src="/site-assets/2c337dd722175d9a.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Marrying a Prisoner</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>8.9M views · 68 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/my-billionaire-husbands-secret-life-34">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="My Billionaire Husband's Secret Life poster" decoding="async" height="800" loading="lazy" src="/site-assets/52877c2033d5e912.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>My Billionaire Husband's Secret Life</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>8.9M views · 62 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/my-fake-mate-is-the-alpha-i-hate-216">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="My Fake Mate Is the Alpha I Hate poster" decoding="async" height="800" loading="lazy" src="/site-assets/4e8c8d8a438a43de.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>My Fake Mate Is the Alpha I Hate</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>7.6M views · 49 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/marry-the-chairman-178">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Marry the Chairman poster" decoding="async" height="800" loading="lazy" src="/site-assets/4ca043412b8845e9.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Marry the Chairman</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>6.3M views · 62 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/outrider-220">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Outrider poster" decoding="async" height="800" loading="lazy" src="/site-assets/cd4b78f660c967fb.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Outrider</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>5.9M views · 53 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/the-champ-is-back-197">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="The Champ Is Back poster" decoding="async" height="800" loading="lazy" src="/site-assets/514aa44d2dfea04c.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>The Champ Is Back</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>5.7M views · 30 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/love-in-the-air-124">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Love in the Air poster" decoding="async" height="800" loading="lazy" src="/site-assets/4f95c2b659e59cfc.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Love in the Air</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>5.4M views · 64 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/blind-vows-199">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Blind Vows poster" decoding="async" height="800" loading="lazy" src="/site-assets/b81fe9a112a65575.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Blind Vows</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>5.4M views · 29 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/viking-vengeance-212">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Viking Vengeance poster" decoding="async" height="800" loading="lazy" src="/site-assets/f26f6387772ef84d.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Viking Vengeance</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>4.9M views · 62 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/accidentally-married-my-boss-221">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Accidentally Married My Boss poster" decoding="async" height="800" loading="lazy" src="/site-assets/8750f0ac347e174b.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Accidentally Married My Boss</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>4.7M views · 70 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/the-shoguns-secret-weapon-232">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="The Shogun's Secret Weapon poster" decoding="async" height="800" loading="lazy" src="/site-assets/c9ae119822d6aee5.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>The Shogun's Secret Weapon</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>4.6M views · 50 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/taming-the-four-spirits-233">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Taming The Four Spirits poster" decoding="async" height="800" loading="lazy" src="/site-assets/bb3e9e2aa04183f5.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Taming The Four Spirits</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>4.6M views · 57 episodes</p>
                </article>
                <article className="group">
                  <a className="block [text-decoration:inherit]" href="/drama/spoiled-by-my-billionaire-sugar-daddy-19">
                    <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                      <img className={"h-full \x67roup-hover:\x73cale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt="Spoiled By My Billionaire Sugar Daddy poster" decoding="async" height="800" loading="lazy" src="/site-assets/6f832d7588fb199f.webp" width="600" />
                    </div>
                    <h3 className={"mt-2 \x6cine-clamp-2 \x74ext-sm \x66ont-medium text-white \x67roup-hover:\x74ext-[#\x6670367] wrap-break-word [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"}>Spoiled By My Billionaire Sugar Daddy</h3>
                  </a>
                  <p className={"mt-1 text-[11px] \x74ext-white/\x340"}>4.6M views · 59 episodes</p>
                </article>
              </div>
            </div>
            <ImportedNavPagination />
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
              <a className={"\x74ext-sm \x74ext-white/\x370 \x68over:\x74ext-white [&]:whitespace-nowrap [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="#">Browse</a>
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

function ImportedNavPagination() {
  return (
    <nav className="mt-10" aria-label="Pagination">
      <ul className={"flex justify-center \x73m:\x6austify-start [&]:items-center [&]:flex-wrap [gap:0.5rem]"}>
        <li>
          <span className={"inline-block \x72ounded \x62g-[#\x6670367] \x74ext-sm \x66ont-semibold [padding-bottom:0.375rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.375rem]"} aria-current="page">1</span>
        </li>
        <li>
          <a className={"inline-block \x72ounded \x62order \x62order-white/\x315 \x74ext-sm \x74ext-white/\x370 \x68over:\x62order-white/\x340 \x68over:\x74ext-white [padding-bottom:0.375rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.375rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/browse/page/2">2</a>
        </li>
        <li>
          <a className={"inline-block \x72ounded \x62order \x62order-white/\x315 \x74ext-sm \x74ext-white/\x370 \x68over:\x62order-white/\x340 \x68over:\x74ext-white [padding-bottom:0.375rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.375rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/browse/page/3">3</a>
        </li>
        <li>
          <a className={"inline-block \x72ounded \x62order \x62order-white/\x315 \x74ext-sm \x74ext-white/\x370 \x68over:\x62order-white/\x340 \x68over:\x74ext-white [padding-bottom:0.375rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.375rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/browse/page/4">4</a>
        </li>
        <li>
          <a className={"inline-block \x72ounded \x62order \x62order-white/\x315 \x74ext-sm \x74ext-white/\x370 \x68over:\x62order-white/\x340 \x68over:\x74ext-white [padding-bottom:0.375rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.375rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/browse/page/5">5</a>
        </li>
        <li>
          <a className={"inline-block \x72ounded \x62order \x62order-white/\x315 \x74ext-sm \x74ext-white/\x370 \x68over:\x62order-white/\x340 \x68over:\x74ext-white [padding-bottom:0.375rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.375rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/browse/page/6">6</a>
        </li>
        <li>
          <a className={"\x72ounded \x62order \x62order-white/\x315 \x74ext-sm \x74ext-white/\x370 \x68over:\x62order-white/\x340 \x68over:\x74ext-white [padding-bottom:0.375rem] [padding-left:0.75rem] [padding-right:0.75rem] [padding-top:0.375rem] [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/browse/page/2" rel="next">Next</a>
        </li>
      </ul>
    </nav>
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
            <a className={"h-10 flex justify-center rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 [&]:items-center no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:2.5rem]"} aria-label="Facebook" href="https://facebook.com/shortical" rel="noopener noreferrer" target="_blank">
              <svg className={"h-[18px] [&]:w-[18px]"} aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a className={"h-10 flex justify-center rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 [&]:items-center no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:2.5rem]"} aria-label="Instagram" href="https://instagram.com/shortical" rel="noopener noreferrer" target="_blank">
              <svg className={"h-[18px] [&]:w-[18px]"} aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a className={"h-10 flex justify-center rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 [&]:items-center no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:2.5rem]"} aria-label="YouTube" href="https://www.youtube.com/@Shorticalapp" rel="noopener noreferrer" target="_blank">
              <svg className={"h-[18px] [&]:w-[18px]"} aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a className={"h-10 flex justify-center rounded-full \x62g-white/[\x30.\x304] \x74ext-white/\x360 \x68over:\x62g-[#\x6670367]/\x310 \x68over:\x74ext-[#\x6670367] \x68over:\x62order-[#\x6670367]/\x330 \x62order \x62order-white/\x35 [&]:items-center no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:all] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:2.5rem]"} aria-label="TikTok" href="https://www.tiktok.com/@shorticalapp" rel="noopener noreferrer" target="_blank">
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
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="#">All series</a>
              </li>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/genres">Browse by genre</a>
              </li>
              <li>
                <a className={"\x74ext-white/\x355 \x74ext-sm \x68over:\x74ext-white no-underline! [text-decoration:inherit] [transition-duration:0.15s] [transition-property:color,background-color,border-color,text-decoration-color,fill,stroke] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)]"} href="/sitemap">Site index</a>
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
            <div className={"flex gap-3 [&]:items-start"}>
              <div className={"hidden \x6dd:\x66lex h-[84px] rounded-lg \x62g-white justify-center [&]:items-center [&]:w-[84px] [flex-shrink:0] [padding:0.375rem]"}>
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
