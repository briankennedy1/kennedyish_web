import { sitePath } from "../../lib/site-path";
import { looks } from "./options";
import "./gallery.css";

export const metadata = {
  title: "Five homepage designs",
  robots: { index: false, follow: false },
};

export default function Gallery() {
  return (
    <main className="gallery">
      <header>
        <h1>Brian Kennedy <span>/</span> Homepages</h1>
        <a href={sitePath("/")}>Current site ↗</a>
      </header>
      <div className="proofs">
        {[...looks, { name: "Current homepage", id: "" }].map(({ name, id }) => {
          const href = sitePath(id ? `/looks/${id}/` : "/");
          return (
            <article key={id}>
              <div className="proof">
                <iframe loading="lazy" title={name} src={href} tabIndex={-1} inert />
              </div>
              <a href={href}>{id && <small>0{id}</small>} {name} <span>↗</span></a>
            </article>
          );
        })}
      </div>
    </main>
  );
}
