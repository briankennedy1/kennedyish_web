/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import { sitePath } from "../../lib/site-path";
import type { Video } from "../../lib/videos";
import { looks } from "./options";

type Entry = Pick<Video, "number" | "title" | "image" | "publishedDate"> & { gear: string };

export function About() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button className="read-bio" onClick={() => dialog.current?.showModal()}>More about me</button>
      <dialog className="bio-dialog" ref={dialog} aria-label="About Brian Kennedy"
        onClick={event => { if (event.currentTarget === event.target) dialog.current?.close(); }}>
        <div>
          <button className="close-bio" aria-label="Close biography" onClick={() => dialog.current?.close()}>×</button>
          <img src={sitePath("/images/avatar-256.jpg")} alt="Brian Kennedy" width="88" height="88" />
          <h2>Hi, I’m Brian.</h2>
          <p>I spent 10 years traveling the world and mountain biking on YouTube and now I’m trying to make my house nice.</p>
          <p>I live in Northern California with my amazing wife Sarah.</p>
          <p>When I’m not working on my house, I spend a lot of time at my private mountain bike club, <a href="https://www.everstoke.bike/" target="_blank" rel="noreferrer">Everstoke</a>, in The Lost Sierra.</p>
          <ol>
            <li>Make my current house nice.</li>
            <li>Buy a bad house and fix it up.</li>
            <li>Build a new house from scratch.</li>
          </ol>
        </div>
      </dialog>
    </>
  );
}

function GridIcon({ list }: { list: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
      {list ? <path d="M1 2h3v3H1zm5 0h11v3H6zM1 8h3v3H1zm5 0h11v3H6zM1 14h3v3H1zm5 0h11v3H6z"/> :
        <path d="M1 1h7v7H1zm9 0h7v7h-7zM1 10h7v7H1zm9 0h7v7h-7z" />}
    </svg>
  );
}

export function VideoShelf({ library, videoPath }: { library: Entry[]; videoPath: string }) {
  const [search, setSearch] = useState("");
  const [list, setList] = useState(false);
  const words = search.toLowerCase().trim().split(/\s+/);
  const entries = library.filter(item => {
    const text = [item.title, item.gear, item.publishedDate, "#" + item.number].join(" ").toLowerCase();
    return words.every(word => text.includes(word));
  });

  return (
    <section className="frame shelf" id="videos" aria-label="Videos">
      <div className="shelf-top">
        <h2>Videos</h2>
        <div className="shelf-tools">
          <label className="find">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5.5 5.5"/>
            </svg>
            <input type="search" placeholder="Search videos & gear" aria-label="Search videos and gear"
              value={search} onChange={event => setSearch(event.target.value)} />
          </label>
          <div className="view-toggle">
            {[false, true].map(state => (
              <button key={String(state)} aria-label={state ? "List view" : "Grid view"} aria-pressed={state === list}
                onClick={() => setList(state)}><GridIcon list={state} /></button>
            ))}
          </div>
        </div>
      </div>
      <div className={list ? "episodes rows" : "episodes tiles"}>
        {entries.map(({ title, number, image, publishedDate }, index) => (
          <a className="episode" key={number} href={sitePath(`${videoPath}/${number}/`)}>
            <div className="thumb"><img src={sitePath(image)} alt="" loading={index < 2 ? "eager" : "lazy"} /></div>
            <div className="caption">
              <h3>{title}</h3>
              <time>{publishedDate}</time>
            </div>
          </a>
        ))}
      </div>
      {!entries.length && <p role="status" className="empty">No matches. <button onClick={() => setSearch("")}>Clear search</button></p>}
    </section>
  );
}

export function LookSwitcher({ active }: { active: string }) {
  const [compact, setCompact] = useState(false);
  const selected = looks.find(item => item.id === active);
  return (
    <nav className="switcher" aria-label="Homepage designs">
      {compact ? (
        <button onClick={() => setCompact(false)} aria-label="Show homepage designs">{active} / 5</button>
      ) : (
        <>
          <a href={sitePath("/looks/")} aria-label="Compare all five" title="Compare all five"><GridIcon list={false} /></a>
          <span>{selected?.name}</span>
          {looks.map(item =>
            <a key={item.id} href={sitePath(`/looks/${item.id}/`)} aria-label={item.name}
              title={item.name} aria-current={active === item.id ? "page" : undefined}>{item.id}</a>
          )}
          <button onClick={() => setCompact(true)} aria-label="Minimize design switcher">−</button>
        </>
      )}
    </nav>
  );
}
