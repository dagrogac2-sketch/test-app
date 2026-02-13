import { Head, Link, router } from '@inertiajs/react';
import PublicLayout from '@/layouts/public/PublicLayout';
import { Button } from '@/components/ui/button';

interface FavoriteMovie {
  id: number;
  tmdb_id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  overview: string;
  created_at: string;
}

interface Props {
  favorites: FavoriteMovie[];
}

export default function MoviesFavorites({ favorites }: Props) {
  const removeFromFavorites = (id: number) => {
    router.post(`/movies/${id}/toggle-favorite`, {}, {
      method: 'delete',
      preserveState: true,
      preserveScroll: true,
    });
  };

  const formatReleaseDate = (dateString: string) => {
    if (!dateString) return '';
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const imageUrl = (path: string | null) => {
    return path ? `https://image.tmdb.org/t/p/w500${path}` : '/placeholder-movie-poster.jpg';
  };

  return (
    <PublicLayout>
      <Head title="My Favorites" />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">My Favorite Movies</h1>

        {favorites.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl text-gray-600">You haven't added any movies to your favorites yet.</h2>
            <Link href="/movies" className="text-blue-600 hover:underline mt-4 inline-block">
              Browse Movies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {favorites.map((movie) => (
              <div key={movie.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                <Link href={`/movies/${movie.tmdb_id}`}>
                  <img
                    src={imageUrl(movie.poster_path)}
                    alt={movie.title}
                    className="w-full h-64 object-cover"
                  />
                </Link>

                <div className="p-4">
                  <Link href={`/movies/${movie.tmdb_id}`}>
                    <h3 className="font-bold text-lg mb-1 line-clamp-1 text-black">{movie.title}</h3>
                  </Link>

                  <p className="text-gray-700 text-sm mb-2">
                    {movie.release_date ? formatReleaseDate(movie.release_date) : 'N/A'}
                  </p>

                  <div className="flex justify-between items-center">
                    <span className="text-yellow-600 font-semibold">
                      ⭐ {movie.vote_average.toFixed(1)}
                    </span>

                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        removeFromFavorites(movie.tmdb_id);
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}