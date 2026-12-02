import { getGenresServer } from '@/lib/api';
import { GenreCard } from '@/components/genres/GenreCard';
import './genres.css';

const FALLBACK_GENRES = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 99, name: 'Documentary' },
  { id: 18, name: 'Drama' },
  { id: 10751, name: 'Family' },
  { id: 14, name: 'Fantasy' },
  { id: 36, name: 'History' },
  { id: 27, name: 'Horror' },
  { id: 10402, name: 'Music' },
  { id: 9648, name: 'Mystery' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Science Fiction' },
  { id: 10770, name: 'TV Movie' },
  { id: 53, name: 'Thriller' },
  { id: 10752, name: 'War' },
  { id: 37, name: 'Western' },
];

export const metadata = {
  title: 'Browse Movie Genres | MovieQuest',
  description: 'Explore movies across all genres - Action, Sci-Fi, Drama, Comedy, Horror, Romance, and more.',
};

export default async function GenresPage() {
  const fetchedGenres = await getGenresServer();
  const genres = fetchedGenres.length > 0 ? fetchedGenres : FALLBACK_GENRES;

  return (
    <main className="min-h-screen bg-background text-foreground pb-20">
      <header className="genre-directory-header">
        <p className="genre-kicker">The MovieQuest collection</p>
        <div className="genre-directory-intro"><h1>Follow your<br /><em>kind of cinema.</em></h1>
        <p>Big adventures, quiet dramas, and everything in between. Pick a genre and find a film worth your evening.</p></div>
      </header>
      {/* Genre Grid */}
      <div className="genre-directory-body">
        <div className="genre-directory-label"><span>Browse the collection</span><span>{genres.length} genres</span></div><div className="genre-directory-grid">
          {genres.map((genre, index) => (
            <GenreCard key={genre.id} genre={genre} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
}