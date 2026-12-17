import { movies, series } from "../data/cinema";
import type { CinemaItem } from "../data/cinema";
import Reveal from "../components/Reveal";

interface FilmstripProps {
  title: string;
  items: CinemaItem[];
}

function Filmstrip({ title, items }: FilmstripProps) {
  return (
    <div className="cinema-collection">
      <Reveal>
        <h3 className="cinema-collection-title">{title}</h3>
      </Reveal>

      <div className="cinema-filmstrip">
        <div className="cinema-perforations" aria-hidden="true" />

        <div className="cinema-frames">
          {items.map((item, index) => (
            <Reveal
              key={item.title}
              className="cinema-frame"
              delay={(index % 4) * 90}
            >
              <div className="cinema-poster">
                <img
                  src={item.poster}
                  alt={`${item.title} poster`}
                  loading="lazy"
                />
              </div>

              <p className="cinema-film-title">{item.title}</p>
            </Reveal>
          ))}
        </div>

        <div className="cinema-perforations" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function Cinema() {
  return (
    <div className="cinema-section">
      <Reveal>
        <p className="cinema-intro">Some of my favourite things to watch.</p>
      </Reveal>

      <Filmstrip title="Favourite Movies" items={movies} />

      <Filmstrip title="Favourite Series" items={series} />
    </div>
  );
}
