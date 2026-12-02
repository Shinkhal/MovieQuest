'use client';

import React from 'react';
import { Star, Bookmark, Film } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Movie } from '@/types/api';
import Image from 'next/image';
import Link from 'next/link';
import { useWatchlist } from '@/hooks/useWatchlist';
import { useSession, signIn } from 'next-auth/react';
import { toast } from 'sonner';

// Standard TMDB genre ID map for fast fallback lookups
const GENRE_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};

export function ResultCard({ movie }: { movie: Movie }) {
  const { data: session } = useSession();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const isBookmarked = isInWatchlist(movie.id);

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!session?.user) {
      signIn(undefined, { callbackUrl: `/movie/${movie.id}` });
      return;
    }
    const added = toggleWatchlist(movie);
    if (added) {
      toast.success(`"${movie.title}" added to your Watchlist`);
    } else {
      toast.info(`"${movie.title}" removed from your Watchlist`);
    }
  };

  const formattedYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : null;

  const genreNames =
    movie.genres?.map((g) => g.name) ||
    movie.genre_ids?.map((id) => GENRE_MAP[id]).filter(Boolean) ||
    [];

  return (
    <article className="group flex h-full min-w-0 flex-col">
      <div className="relative aspect-[2/3] overflow-hidden rounded-md bg-muted">
        <Link href={`/movie/${movie.id}`} className="relative block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" aria-label={`View ${movie.title}`}>
          {posterUrl ? (
            <Image src={posterUrl} alt={movie.title} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 230px" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.035]" loading="lazy" />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-muted-foreground"><Film className="h-8 w-8" /><span className="text-xs">Poster unavailable</span></div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-16 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">
            <span className="text-xs font-medium text-white">Explore film ↗</span>
          </div>
        </Link>
        <button type="button" onClick={handleBookmark} aria-pressed={isBookmarked}
          aria-label={`${isBookmarked ? 'Remove' : 'Save'} ${movie.title} ${isBookmarked ? 'from' : 'to'} watchlist`}
          className={cn('absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white', isBookmarked ? 'bg-white text-black' : 'bg-black/65 text-white hover:bg-black/90')}>
          <Bookmark className={cn('h-4 w-4', isBookmarked && 'fill-current')} />
        </button>
      </div>
      <div className="flex flex-1 flex-col pt-3.5 pb-2">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs tabular-nums text-muted-foreground">
          <span>{formattedYear || 'Release TBA'}</span>
          <span className="inline-flex items-center gap-1.5" aria-label={movie.vote_average > 0 ? `Rating ${movie.vote_average.toFixed(1)} out of 10` : 'Not rated'}>
            <Star aria-hidden="true" className="h-3 w-3 fill-current" />{movie.vote_average > 0 ? <><span className="font-medium text-foreground">{movie.vote_average.toFixed(1)}</span><span>/ 10</span></> : 'Not rated'}
          </span>
        </div>
        <Link href={`/movie/${movie.id}`} className="rounded-sm focus-visible:outline-2 focus-visible:outline-primary">
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary" title={movie.title}>{movie.title}</h3>
        </Link>
        {genreNames.length > 0 && <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{genreNames.slice(0, 2).join(' · ')}</p>}
      </div>
    </article>
  );
}
