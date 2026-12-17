import Link from "next/link";
import { propertyFilms, type PropertyFilm } from "@/content/property-films";
import { Container, Section } from "@/components/marketing/shared";

export function PropertyFilmCard({ film }: { film: PropertyFilm }) {
  const video = "src" in film ? film : {
    src: `/property-films/${film.id}.mp4`,
    poster: `/property-films/posters/${film.id}.png`,
  };

  return (
    <figure className="film-card" id={film.id}>
      <div className={`film-player film-player-${film.format}`}>
        <video controls playsInline preload="none" poster={video.poster} aria-label={film.title}>
          <source src={video.src} type="video/mp4" />
          <a href={video.src}>Download {film.title}</a>
        </video>
      </div>
      <figcaption>
        <p className="eyebrow">{film.category}</p>
        <h3>{film.title}</h3>
        <p>{film.description}</p>
      </figcaption>
    </figure>
  );
}

export default function PropertyFilms({ featured = false }: { featured?: boolean }) {
  const films = featured ? propertyFilms.slice(0, 3) : propertyFilms;
  return (
    <Section id="property-films" className="property-films-section">
      <Container>
        <div className="section-heading heading-with-link">
          <div>
            <p className="eyebrow">PROPERTY FILMS</p>
            <h2>{featured ? "See what we make." : "From plans, photos and models to film."}</h2>
            <p>Explore our production examples, from off-plan walkthroughs to vertical social reels.</p>
          </div>
          <Link className="text-link" href={featured ? "/work" : "/real-estate"}>
            {featured ? "Explore our work" : "Explore real estate services"}
          </Link>
        </div>
        <div className={`film-grid ${featured ? "film-grid-featured" : ""}`}>
          {films.map((film) => <PropertyFilmCard film={film} key={film.id} />)}
        </div>
        <p className="film-note">Production examples include digitally generated property visualisations.</p>
      </Container>
    </Section>
  );
}
