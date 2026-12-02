'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMovies } from '@/lib/api';
import { MovieCarousel } from '@/components/home/MovieCarousel';
import './landing.css';

export default function Home() {
  const trending = useMovies({ type: 'trending' });
  const rated = useMovies({ type: 'top_rated' });
  const featured = trending.data?.results?.find(movie => movie.backdrop_path);
  return (
    <main className="cinema-home">
      <section className="cinema-hero">
        {featured && <Image className="cinema-backdrop" src={`https://image.tmdb.org/t/p/w1280${featured.backdrop_path}`} alt="" fill priority sizes="100vw" />}
        <div className="cinema-shade" />
        <div className="cinema-hero-inner">
          <p className="cinema-eyebrow">A world of cinema. One place to explore.</p>
          <h1>Good films.<br /><em>Great discoveries.</em></h1>
          <p className="cinema-intro">From the films everyone’s talking about to the ones you’ll wish you’d found sooner. Find your next watch on MovieQuest.</p>
          <form action="/search" className="cinema-search">
            <label htmlFor="film-search" className="sr-only">Search movies</label>
            <input id="film-search" name="q" placeholder="Search for a film…" type="search" />
            <button type="submit">Find a film <span aria-hidden="true">↗</span></button>
          </form>
          <div className="cinema-quick"><span>Set the mood</span><Link href="/genres/878">Sci-fi</Link><Link href="/genres/18">Drama</Link><Link href="/genres/53">Thriller</Link><Link href="/genres/35">Comedy</Link></div>
        </div>
        {featured && <Link className="cinema-credit" href={`/movie/${featured.id}`}><span>In the spotlight</span>{featured.title} ↗</Link>}
      </section>
      <div className="cinema-content">
        <div className="cinema-section-label"><span>01 / The conversation</span><span>Discover what’s moving audiences</span></div>
        {trending.isLoading ? <div className="cinema-loading" role="status">Loading this week’s films…</div> : trending.isError ? <p className="cinema-loading">Films couldn’t load. <button onClick={() => trending.refetch()}>Try again</button></p> : <MovieCarousel title="This week in film" subtitle="The titles finding their audience right now." movies={trending.data?.results?.slice(0, 12) || []} />}
        <section className="cinema-genres">
          <div><p className="cinema-eyebrow">Follow your curiosity</p><h2>What are you<br />in the mood for?</h2><Link href="/genres">Explore every genre ↗</Link></div>
          <div className="cinema-genre-list">{[{id:28,name:'A little adrenaline',label:'Action'},{id:878,name:'Another world',label:'Science fiction'},{id:18,name:'Something that stays',label:'Drama'},{id:35,name:'A lighter evening',label:'Comedy'}].map((genre,i)=><Link key={genre.id} href={`/genres/${genre.id}`}><span className="cinema-number">0{i+1}</span><span>{genre.name}<small>{genre.label}</small></span><span aria-hidden="true">↗</span></Link>)}</div>
        </section>
        <div className="cinema-section-label"><span>02 / Worth your time</span><span>Audience favorites</span></div>
        {rated.isLoading ? <div className="cinema-loading" role="status">Loading audience favorites…</div> : rated.isError ? <p className="cinema-loading">Films couldn’t load. <button onClick={() => rated.refetch()}>Try again</button></p> : <MovieCarousel title="A lasting impression" subtitle="Highly rated films to add to your list." movies={rated.data?.results?.slice(0, 12) || []} />}
        <section className="cinema-watchlist"><span>Your next movie night starts here.</span><h2>Less searching.<br />More watching.</h2><p>Keep the films that catch your eye in one place, ready for whenever the mood strikes.</p><Link href="/watchlist">Open your watchlist ↗</Link></section>
      </div>
    </main>
  );
}
