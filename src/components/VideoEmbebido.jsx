import React from 'react';

/** Video de YouTube embebido y responsivo (ratio 16:9 de Bootstrap). */
export default function VideoEmbebido({ videoId, titulo }) {
  if (!videoId) return null;
  return (
    <figure className="my-4">
      <div className="ratio ratio-16x9 rounded overflow-hidden shadow-sm">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title={titulo}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      {titulo && <figcaption className="text-center small text-muted mt-2">{titulo}</figcaption>}
    </figure>
  );
}
