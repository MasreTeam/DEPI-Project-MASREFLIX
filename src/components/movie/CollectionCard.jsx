import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MoviePoster from './MoviePoster';
import { movieService } from '../../services/movieService';

/** Collection (franchise) card. It opens the collection's first movie, resolving it on click when needed. */
export default function CollectionCard({ collection, className = '' }) {
  const navigate = useNavigate();
  const [state, setState] = useState('idle'); // idle | loading | error

  const body = (
    <>
      <MoviePoster src={collection.posterPath} title={collection.title} className="transition-transform group-hover:scale-[1.02]" />
      <h3 title={collection.title} className="mt-3 truncate text-sm font-semibold">{collection.title}</h3>
      <p className="mt-0.5 text-xs text-muted">{state === 'loading' ? 'Opening…' : 'Collection'}</p>
    </>
  );

  if (collection.firstMovieId) {
    return (
      <article className={className}>
        <Link to={`/movie/${collection.firstMovieId}`} className="group block rounded-md">{body}</Link>
      </article>
    );
  }

  const open = async () => {
    setState('loading');
    try {
      const id = await movieService.getCollectionFirstMovieId(collection);
      if (id) navigate(`/movie/${id}`);
      else setState('error');
    } catch {
      setState('error');
    }
  };

  return (
    <article className={className}>
      <button type="button" onClick={open} disabled={state === 'loading'} className="group block w-full rounded-md text-left">{body}</button>
      {state === 'error' && <p role="alert" className="mt-1 text-xs text-danger">Couldn’t open this collection. Try again.</p>}
    </article>
  );
}
