import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function FlyerCarousel({ flyers }) {
  const [current, setCurrent] = useState(0);
  const activeFlyer = flyers[current];

  function move(direction) {
    setCurrent((index) => (index + direction + flyers.length) % flyers.length);
  }

  return (
    <div className="flyer-carousel" aria-label="Carrusel de flyers">
      <div className="flyer-stage">
        <button
          className="flyer-arrow flyer-arrow-left"
          onClick={() => move(-1)}
          type="button"
          aria-label="Flyer anterior"
        >
          <ChevronLeft size={22} />
        </button>
        <img src={activeFlyer.imagen} alt={activeFlyer.titulo} />
        <button
          className="flyer-arrow flyer-arrow-right"
          onClick={() => move(1)}
          type="button"
          aria-label="Flyer siguiente"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="flyer-info">
        <span>{activeFlyer.fecha}</span>
        <strong>{activeFlyer.titulo}</strong>
        <small>{activeFlyer.detalle}</small>
      </div>

      <div className="flyer-controls">
        <div className="flyer-dots">
          {flyers.map((flyer, index) => (
            <button
              aria-label={`Ver ${flyer.titulo}`}
              className={index === current ? "active" : ""}
              key={flyer.id}
              onClick={() => setCurrent(index)}
              type="button"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default FlyerCarousel;
