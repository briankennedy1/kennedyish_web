/* eslint-disable @next/next/no-img-element */
import { Newsreader, Archivo_Black } from "next/font/google";
import { notFound } from "next/navigation";
import { sitePath } from "../../../lib/site-path";
import { videos } from "../../../lib/videos";
import { About, LookSwitcher, VideoShelf } from "../controls";
import { looks } from "../options";
import { condensed } from "../condensed";
import { MountainRange, House, Pencil, Stamp } from "../marks";
import "../looks.css";

const editorial = Newsreader({ style: ["normal", "italic"], subsets: ["latin"], variable: "--editorial" });
const heavy = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--heavy" });

export const dynamicParams = false;
export function generateStaticParams() {
  return looks.map(({ id }) => ({ look: id }));
}

export const metadata = {
  title: "Homepage previews",
  robots: { index: false, follow: false },
};

const portrait = sitePath(process.env.PREVIEW_PORTRAIT || "/images/000full-960.webp");
const library = videos
  .filter((video) => video.listed !== false)
  .sort((a, b) => Date.parse(b.publishedDate) - Date.parse(a.publishedDate) || b.number - a.number)
  .map(({ title, publishedDate, number, image, products, projects }) => ({
    title, publishedDate, number, image,
    gear: [...products, ...(projects ?? []).flatMap(p => p.products)]
      .map(product => product.name).join(" "),
  }));

function Links() {
  return (
    <div className="socials">
      <a href="https://www.youtube.com/@kennedyish" target="_blank" rel="noreferrer">
        <span className="yt-mark" aria-hidden="true" style={{ maskImage: `url(${sitePath("/images/products/youtube.svg")})` }} />YouTube
      </a>
      <a href="mailto:kennedyishcontact@gmail.com">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3.5 6 8.5 7 8.5-7"/>
        </svg>
        Contact
      </a>
    </div>
  );
}

function Photo() {
  return <img className="portrait" src={portrait} alt="Brian Kennedy" fetchPriority="high" />;
}

function Intro() {
  return (
    <div className="intro">
      Hi, I’m Brian. I spent 10 years traveling the world and mountain biking on YouTube
      and now I’m trying to make my house nice.{" "}
      <About />
    </div>
  );
}

function Workshop() {
  return (
    <section className="mast frame" id="about">
      <div className="mast-copy">
        <div className="tag"><House />Home improvement tech</div>
        <h1>Brian <span>Kennedy</span></h1>
        <Intro />
        <Links />
      </div>
      <div className="bench-photo"><Photo /></div>
      <div className="tape" aria-hidden="true" />
    </section>
  );
}

function Sierra() {
  return (
    <section className="mast" id="about">
      <MountainRange />
      <div className="frame">
        <div className="tag">Home improvement tech</div>
        <h1>Brian <span className="medallion"><Photo /></span> <i>Kennedy</i></h1>
        <Intro />
        <Links />
      </div>
    </section>
  );
}

function Cinema() {
  return (
    <section className="mast" id="about">
      <Photo />
      <div className="frame">
        <div className="tag"><span />Home improvement tech</div>
        <h1>Brian <br/>Kennedy</h1>
        <Intro />
        <Links />
        <a className="down" href="#videos" aria-label="Jump to videos">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M14 2v23M4 15l10 10 10-10"/>
          </svg>
        </a>
      </div>
    </section>
  );
}

function Index() {
  return (
    <section className="mast" id="about">
      <div className="index-sign"><House /><span>Home improvement tech</span></div>
      <div className="index-identity">
        <Photo />
        <h1>Brian <br />Kennedy<span>.</span></h1>
      </div>
      <Intro />
      <Links />
    </section>
  );
}

function Toolbox() {
  return (
    <section className="mast" id="about">
      <div className="frame">
        <div className="mast-copy">
          <div className="tag">Home improvement tech</div>
          <h1>Brian <span>Kennedy</span></h1>
          <Intro />
          <Links />
        </div>
        <div className="cover-art">
          <div className="sticker"><Photo /></div>
          <img className="pliers" src={sitePath("/images/video-6/kleinsidecutters-art-v1-900.webp")} alt="" />
          <Pencil />
          <Stamp />
          <svg className="accents" width="100" height="90" viewBox="0 0 100 90" aria-hidden="true">
            <path d="M78 61 63 6l15-3 5 55zm-9 8L15 36l10-14 48 41zm-6 12L4 87 5 73l57 3z" fill="currentColor"/>
          </svg>
        </div>
      </div>
    </section>
  );
}

const designs = { workshop: Workshop, sierra: Sierra, cinema: Cinema, index: Index, toolbox: Toolbox };

export default async function LookPage({ params }: { params: Promise<{ look: string }> }) {
  const { look } = await params;
  const active = looks.find(item => item.id === look);
  if (!active) notFound();
  const Masthead = designs[active.key];

  return (
    <>
      <main className={`look ${active.key} ${condensed.variable} ${editorial.variable} ${heavy.variable}`}>
        <Masthead />
        <VideoShelf library={library} videoPath={active.key === "workshop" ? `/looks/${look}` : ""} />
      </main>
      <LookSwitcher active={active.id} />
    </>
  );
}
