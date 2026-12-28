/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
import { sitePath } from "../../../../lib/site-path";
import { getVideoByNumber, videos, type MiniProject, type Product } from "../../../../lib/videos";
import { condensed } from "../../condensed";
import { House } from "../../marks";
import { Player, ProductImage } from "./media";
import "../../looks.css";
import "./video.css";

type Props = { params: Promise<{ look: string; number: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return videos.filter(video => video.listed !== false)
    .map(video => ({ look: "1", number: String(video.number) }));
}

async function resolveVideo({ params }: Props) {
  const { look, number } = await params;
  const video = getVideoByNumber(number);
  if (look !== "1" || !video || video.listed === false) notFound();
  return video;
}

export async function generateMetadata(props: Props) {
  const video = await resolveVideo(props);
  return { title: video.title, robots: { index: false, follow: false } };
}

function Header({ hasGear }: { hasGear: boolean }) {
  return (
    <header className="bench-header frame">
      <a className="bench-brand" href={sitePath("/looks/1/")} aria-label="Brian Kennedy home">
        <House />
        <span>Brian <b>Kennedy</b></span>
      </a>
      <nav aria-label="Video navigation">
        <a href={sitePath("/looks/1/#videos")}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M0 0h7v7H0zm9 0h7v7H9zM0 9h7v7H0zm9 0h7v7H9z" />
          </svg>
          Videos
        </a>
        {hasGear && (
          <a href="#products">
            Products
            <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 1v15M2.5 9.5 9 16l6.5-6.5" />
            </svg>
          </a>
        )}
      </nav>
    </header>
  );
}

function Gear({ items }: { items: Product[] }) {
  return (
    <ul className={items.filter(item => item.image).length === 1 && items.length > 1 ? "parts single-art" : "parts"}>
      {items.map((item, i) => (
        <li key={item.url + item.name}>
          <a href={item.url} target="_blank" rel="sponsored noreferrer">
            <span className="part-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            {item.image && <ProductImage src={sitePath(item.image)} tilt={item.imageTilt} />}
            <div className="part-info">
              <h3>{item.name}</h3>
              {item.description && <p>{item.description}</p>}
              <span className="part-store">{item.source}</span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Group({ group }: { group: MiniProject }) {
  return (
    <section className="parts-section">
      <div className="tape" aria-hidden="true" />
      <div className="parts-heading">
        <div>
          <h2>{group.label === "PRODUCTS" ? "Products used" : group.label}</h2>
          {group.subtitle && <p className="part-subtitle">{group.subtitle}</p>}
          {group.note && <p className="part-note">{group.note}</p>}
        </div>
        {group.image && <img src={sitePath(group.image)} alt={group.imageAlt ?? ""} loading="lazy" />}
      </div>
      {group.products.length > 0 && <Gear items={group.products} />}
    </section>
  );
}

export default async function WorkshopVideo(props: Props) {
  const video = await resolveVideo(props);
  const [title, ...subtitles] = video.title.split(" | ");
  const groups: MiniProject[] = [...(video.projects ?? [])];
  if (video.products.length) groups.push({ label: "PRODUCTS", products: video.products });
  const hasGear = groups.some(group => group.products.length > 0);

  return (
    <div className={`look workshop bench ${condensed.variable}`}>
      <Header hasGear={hasGear} />
      <main>
        <div className="theater">
          <Player title={video.title} image={sitePath(video.image)} youtubeId={video.youtubeId} />
        </div>
        <div className="frame">
          <div className="bench-copy">
            <h1>
              {title}
              {subtitles.length > 0 && (
                <span><span className="sr-only"> | </span>{subtitles.join(" | ")}</span>
              )}
            </h1>
            <time dateTime={new Date(video.publishedDate).toISOString().slice(0, 10)}>{video.publishedDate}</time>
            {video.description && <p>{video.description}</p>}
          </div>
          {groups.length ? (
            <div id="products">
              {groups.map(group => <Group key={group.label} group={group} />)}
              {hasGear && (
                <p className="bench-disclosure">
                  Some links may be affiliate links. If you buy through them, it will support the channel at no extra cost to you.
                </p>
              )}
            </div>
          ) : <div className="tape" aria-hidden="true" />}
        </div>
      </main>
    </div>
  );
}
