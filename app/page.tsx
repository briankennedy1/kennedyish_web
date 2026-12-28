/* eslint-disable @next/next/no-img-element */
import { sitePath } from "../lib/site-path";
import { videos } from "../lib/videos";
import { About, VideoShelf } from "./components/VideoShelf";
import { House } from "./components/House";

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
  return <img className="portrait" src={sitePath("/images/workshop.webp")} alt="Brian Kennedy" fetchPriority="high" />;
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

function WorkshopIntro() {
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


export default function Home() {
  return (
    <main className="workshop">
      <WorkshopIntro />
      <VideoShelf library={library} />
    </main>
  );
}
