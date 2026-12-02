import Link from 'next/link';

const DESCRIPTIONS: Record<string, string> = {
  Action: 'High stakes. No holding back.', Adventure: 'For the places you haven’t been.',
  Animation: 'Imagination, frame by frame.', Comedy: 'Make room for a little laughter.',
  Crime: 'Every motive has a story.', Documentary: 'Real lives. Wider perspectives.',
  Drama: 'Stories that stay with you.', Family: 'A movie night for everyone.',
  Fantasy: 'Leave the ordinary behind.', History: 'The past, brought into focus.',
  Horror: 'Keep the lights on.', Music: 'Stories with their own rhythm.',
  Mystery: 'Look a little closer.', Romance: 'All the ways we fall in love.',
  'Science Fiction': 'A glimpse beyond the possible.', 'TV Movie': 'Small-screen stories to discover.',
  Thriller: 'One more twist. One more scene.', War: 'Human stories on the front line.',
  Western: 'Wide horizons. Unfinished business.',
};

export function GenreCard({ genre, index = 0 }: { genre: { id: number; name: string }; index?: number }) {
  return (
    <Link href={`/genres/${genre.id}`} className="genre-directory-item">
      <span className="genre-item-number">{String(index + 1).padStart(2, '0')}</span>
      <div><h2>{genre.name}</h2><p>{DESCRIPTIONS[genre.name] || 'Find your next discovery.'}</p></div>
      <span className="genre-item-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}
